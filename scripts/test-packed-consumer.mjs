import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { spawn, spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join, relative } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { chromium } from '@playwright/test'
import cssSizeBudgets from './css-size-budgets.json' with { type: 'json' }
import { installedPackedNuxt, packedNuxtConfig, packedNuxtDependencies, packedNuxtOverrides } from './packed-nuxt.mjs'

const rootDir = fileURLToPath(new URL('..', import.meta.url))
const rootRequire = createRequire(join(rootDir, 'package.json'))
const nuxtRequire = createRequire(rootRequire.resolve('nuxt/package.json'))
const consumerDir = mkdtempSync(join(tmpdir(), 'selaras-packed-'))

function run(label, command, args, cwd = consumerDir) {
  console.log(`[packed] ${label}`)
  const result = spawnSync(command, args, { cwd, env: process.env, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  if (result.error)
    throw result.error
  assert.equal(result.status, 0, `${label}\n${result.stdout}\n${result.stderr}`)
  return result.stdout
}

function readPackedArchive(output) {
  // npm 11 reports `npm pack --json` as an array. npm 12 returns an object
  // keyed by package name. The compatibility gate supports both because
  // release deliberately uses npm for its final pack.
  const result = JSON.parse(output)
  const archives = Array.isArray(result) ? result : Object.values(result)
  assert.equal(archives.length, 1, 'npm pack must report exactly one archive')
  const [archive] = archives
  assert.ok(archive && typeof archive === 'object' && typeof archive.filename === 'string', 'npm pack must report its archive')
  return archive
}

function installedManifest(name) {
  for (const directory of nuxtRequire.resolve.paths(name) ?? []) {
    const path = join(directory, name, 'package.json')
    if (existsSync(path)) {
      const manifest = JSON.parse(readFileSync(path, 'utf8'))
      if (manifest.name === name)
        return manifest
    }
  }
  throw new Error(`Cannot find installed manifest for ${name}`)
}

async function findFreePort() {
  const reservation = createServer()
  await new Promise((resolve, reject) => {
    reservation.once('error', reject)
    reservation.listen(0, '127.0.0.1', resolve)
  })
  const address = reservation.address()
  assert.ok(address && typeof address !== 'string')
  const { port } = address
  await new Promise(resolve => reservation.close(resolve))
  return port
}

async function inspectSsr(prefixed = true, explicitTheme = false) {
  const port = await findFreePort()
  const server = spawn(process.execPath, ['.output/server/index.mjs'], {
    cwd: consumerDir,
    env: { ...process.env, NITRO_HOST: '127.0.0.1', NITRO_PORT: String(port), PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let output = ''
  try {
    const url = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Packed server startup timed out\n${output}`)), 30_000)
      server.once('error', (error) => {
        clearTimeout(timer)
        reject(error)
      })
      server.once('exit', (code) => {
        clearTimeout(timer)
        reject(new Error(`Packed server exited: ${code}\n${output}`))
      })
      const collect = (chunk) => {
        output += chunk.toString()
        const match = output.match(/http:\/\/127\.0\.0\.1:\d+/)
        if (match) {
          clearTimeout(timer)
          resolve(match[0])
        }
      }
      server.stdout.on('data', collect)
      server.stderr.on('data', collect)
    })
    const response = await fetch(url)
    assert.equal(response.status, 200)
    const html = await response.text()
    if (explicitTheme) {
      assert.match(html, /<button(?=[^>]*id="explicit-primary")(?=[^>]*data-selaras-color="primary")/, 'an explicit replacement must serve the default role during SSR')
      assert.match(html, /<button(?=[^>]*id="explicit-brand")(?=[^>]*data-selaras-color="brand")/, 'an explicit custom role must serve during SSR')
      const stylesheets = [...html.matchAll(/<link [^>]+>/g)]
        .filter(([tag]) => tag.includes('rel="stylesheet"'))
        .map(([tag]) => tag.match(/href="([^"]+)"/)?.[1])
      const css = (await Promise.all(stylesheets.map(async (href) => {
        assert.ok(href)
        const result = await fetch(new URL(href, url))
        assert.equal(result.status, 200)
        return result.text()
      }))).join('\n')
      const classPrefix = prefixed ? 'tw\\:' : ''
      assert.ok(css.includes(`.${classPrefix}inline-flex`), 'structural CSS must retain library source discovery')
      assert.ok(css.includes('--selaras-resolved-color-primary-fill:var(--selaras-color-primary-fill,#123456)'), 'explicit primary recipe must be generated')
      assert.ok(css.includes('--selaras-resolved-color-brand-fill:var(--selaras-color-brand-fill,#456789)'), 'explicit custom recipe must be generated')
      assert.ok(css.includes('--selaras-surface-default:#f8fafc'), 'explicit functional inputs must reach the compiled CSS')
      assert.ok(!css.includes('--color-selaras-indigo-500:'), 'structural import must not emit Selaras owned foundations')
      if (process.env.SELARAS_PACKED_BROWSER) {
        const browser = await chromium.launch({ executablePath: process.env.SELARAS_PACKED_BROWSER_EXECUTABLE_PATH })
        try {
          const page = await browser.newPage({ viewport: { width: 959, height: 800 } })
          const issues = []
          page.on('pageerror', error => issues.push(error.message))
          page.on('console', (message) => {
            if (/hydration|mismatch|\[Selaras\]/i.test(message.text()))
              issues.push(message.text())
          })
          await page.goto(url)
          const primary = page.locator('#explicit-primary')
          const brand = page.locator('#explicit-brand')
          await primary.waitFor({ state: 'visible' })
          await brand.waitFor({ state: 'visible' })
          assert.equal(await primary.evaluate(element => getComputedStyle(element).backgroundColor), 'rgb(18, 52, 86)')
          assert.equal(await brand.evaluate(element => getComputedStyle(element).backgroundColor), 'rgb(69, 103, 137)')
          assert.equal(await brand.evaluate(element => element.closest('[data-selaras-theme]')?.getAttribute('data-selaras-theme')), 'global')
          assert.deepEqual(issues, [])
          console.log(`[packed] ${prefixed ? 'prefixed' : 'normal'} structural-theme hydration, portal, and semantic colors passed`)
        }
        finally {
          await browser.close()
        }
      }
      return
    }
    const pattern = value => new RegExp(value.source.replaceAll('tw:', prefixed ? 'tw:' : ''), value.flags)
    const configOutput = html.match(/<output[^>]*id="packed-config"[^>]*>en-GB<\/output>/)?.[0]
    assert.ok(configOutput, 'namespaced runtime configuration must render in SSR')
    assert.ok(configOutput.includes('data-icon="packed:close"'))
    assert.ok(configOutput.includes('data-message="Packed close"'))
    assert.ok(configOutput.includes('data-ripple="false"'))
    for (const [id, className] of [
      ['remaining-code-button', 'outline-dotted'],
      ['remaining-code-tree', 'outline-double'],
      ['remaining-prose-heading', 'outline-dashed'],
      ['remaining-prose-pre', 'tracking-tight'],
      ['remaining-splitter', 'outline-dotted'],
      ['remaining-panel', 'outline-double'],
      ['remaining-handle', 'outline-solid'],
      ['remaining-table', 'outline-offset-2'],
      ['remaining-tree', 'outline-offset-4'],
    ]) {
      const tag = [...html.matchAll(/<[^/!][^>]+>/g)].find(([tag]) => tag.includes(` id="${id}"`) || tag.includes(` data-testid="${id}"`))?.[0]
      assert.ok(tag, `${id} must render in the installed consumer`)
      assert.ok(tag.includes(`${prefixed ? 'tw:' : ''}${className}`), `${id} must receive its public theme recipe`)
    }
    assert.match(html, pattern(/<button(?=[^>]*id="packed-default")(?=[^>]*data-selaras-color="published")(?=[^>]*type="button")(?=[^>]*tw:h-11)/))
    assert.match(html, /<a(?=[^>]*id="packed-link-button")(?=[^>]*href="\/packed-destination")(?=[^>]*underline)/, 'SButton to must render a styled NuxtLink')
    assert.match(html, /<button(?=[^>]*id="packed-seed")(?=[^>]*data-selaras-color="seeded")/)
    assert.match(html, pattern(/<button(?=[^>]*id="packed-default")(?=[^>]*tw:font-bold)/), 'registered roles must match typed application compound variants')
    assert.match(html, pattern(/<button(?=[^>]*id="packed-scoped")(?=[^>]*data-selaras-color="published")(?=[^>]*tw:h-8)/))
    assert.match(html, /<button(?=[^>]*id="packed-registered-builtin")(?=[^>]*data-selaras-color="secondary")/)
    assert.match(html, /<button(?=[^>]*id="packed-runtime-builtin")(?=[^>]*data-selaras-color="primary")/)
    assert.match(html, pattern(/<div(?=[^>]*id="packed-card")(?=[^>]*tw:outline-dashed)/), 'Card conditions must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-card-group")(?=[^>]*tw:outline-dotted)/), 'CardGroup conditions must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-container")(?=[^>]*tw:outline-double)/), 'Container conditions must reach its recipe')
    assert.match(html, pattern(/<header(?=[^>]*id="packed-header")(?=[^>]*tw:outline-solid)/), 'Header must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-page-header")(?=[^>]*tw:outline-offset-2)/), 'PageHeader must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-skeleton")(?=[^>]*tw:outline-offset-4)/), 'Skeleton conditions must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-avatar-group")(?=[^>]*tw:outline-dashed)/), 'AvatarGroup conditions must reach its recipe')
    const avatarGroup = html.match(/<div[^>]*id="packed-avatar-group"[^>]*>([\s\S]*?)<\/div>/)?.[1]
    assert.ok(avatarGroup, 'AvatarGroup must render in the installed consumer')
    assert.equal((avatarGroup.match(/data-packed-avatar-item/g) ?? []).length, 2, 'compiled lists must wrap each visible avatar separately')
    assert.match(avatarGroup, /\+1/, 'compiled lists must show their overflow count')
    assert.doesNotMatch(avatarGroup, /id="packed-avatar-C"/, 'compiled lists must respect max during SSR')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-button-group")(?=[^>]*tw:outline-dotted)/), 'ButtonGroup conditions must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-input-group")(?=[^>]*tw:outline-double)/), 'InputGroup conditions must reach its recipe')
    assert.match(html, pattern(/<aside(?=[^>]*id="packed-page-aside")(?=[^>]*tw:outline-solid)/), 'PageAside must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-scroll-area")(?=[^>]*tw:outline-offset-4)/), 'ScrollArea must reach its recipe')
    assert.match(html, pattern(/<li[^>]*tw:outline-dashed[^>]*><a[^>]*href="\/child"/), 'ContentNavigation nested conditions must reach its recipe')
    assert.match(html, pattern(/<nav(?=[^>]*id="packed-content-surround")[\s\S]*?<a(?=[^>]*href="\/next")(?=[^>]*tw:outline-dotted)/), 'ContentSurround alignment conditions must reach its recipe')
    assert.match(html, pattern(/<nav(?=[^>]*id="packed-content-toc")(?=[^>]*tw:outline-double)/), 'ContentToc must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-callout")(?=[^>]*tw:outline-dashed)/), 'Callout conditions must reach its recipe')
    assert.match(html, pattern(/<kbd(?=[^>]*id="packed-kbd")(?=[^>]*tw:outline-dotted)/), 'Kbd conditions must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-progress")(?=[^>]*tw:outline-double)/), 'Progress conditions must reach its recipe')
    assert.match(html, pattern(/<div(?=[^>]*id="packed-read-more")(?=[^>]*tw:outline-solid)/), 'ReadMore conditions must reach its recipe')
    assert.match(html, pattern(/<span(?=[^>]*id="packed-badge")(?=[^>]*data-selaras-color="published")(?=[^>]*tw:bg-\[var\(--_selaras-color-subtle\)\])/))
    assert.match(html, /<span(?=[^>]*id="packed-dot")(?=[^>]*role="img")(?=[^>]*aria-label="Offline")(?=[^>]*data-selaras-color="neutral")/)
    assert.match(html, pattern(/<div(?=[^>]*data-selaras-color="published")(?=[^>]*tw:tracking-normal)/), 'registered roles must reach Alert recipe conditions')
    assert.match(html, pattern(/<span(?=[^>]*data-selaras-color="published")(?=[^>]*tw:tracking-tight)/), 'registered roles must reach Avatar recipe conditions')
    assert.match(html, pattern(/<button(?=[^>]*aria-label="Color picker")(?=[^>]*data-selaras-color="published")(?=[^>]*tw:tracking-wide)/), 'registered roles must reach ColorPicker recipe conditions')
    assert.match(html, pattern(/tw:tracking-widest/), 'registered roles must reach FileUpload recipe conditions')
    assert.match(html, pattern(/<span(?=[^>]*id="packed-icon")(?=[^>]*data-selaras-color="published")(?=[^>]*tw:align-top)/), 'registered roles must reach Icon recipe conditions')
    assert.match(html, pattern(/<a(?=[^>]*href="\/")(?=[^>]*tw:underline-offset-8)/), 'registered roles must reach NavigationMenu recipe conditions')
    assert.match(html, pattern(/<nav(?=[^>]*id="packed-breadcrumb")(?=[^>]*data-selaras-color="published")(?=[^>]*tw:outline-offset-2)/), 'registered roles must reach Breadcrumb recipe conditions')
    assert.match(html, pattern(/id="packed-accordion"(?=[^>]*tw:outline-dashed)/), 'registered roles must reach Accordion recipe conditions')
    assert.match(html, pattern(/id="packed-collapsible"(?=[^>]*tw:outline-dotted)/), 'registered roles must reach Collapsible recipe conditions')
    assert.match(html, /id="packed-separator"/, 'the published Separator must render during SSR')
    assert.match(html, pattern(/tw:opacity-75/), 'registered roles must reach Separator recipe conditions')
    assert.match(html, pattern(/id="packed-stepper"(?=[^>]*tw:outline-double)/), 'registered roles must reach Stepper recipe conditions')
    assert.match(html, /Packed step 1 of 1/, 'published Stepper progress must use the message formatter during SSR')
    assert.doesNotMatch(html, />\s*Step \d+ of /, 'published Stepper must not retain the fixed English announcement')
    assert.match(html, pattern(/<nav(?=[^>]*id="packed-pagination")(?=[^>]*tw:outline-offset-4)/), 'Pagination layout conditions must reach its own recipe')
    assert.match(html, pattern(/id="packed-tabs"(?=[^>]*tw:outline-solid)/), 'registered roles must reach Tabs recipe conditions')
    assert.ok(html.includes('--selaras-color-primary-fill: #6789ab;'), 'built-in runtime tokens must appear in SSR head')
    assert.ok(html.includes('--selaras-color-published-fill: #456789;'), 'runtime app-config CSS must appear in SSR head')
    assert.ok(html.includes('--selaras-color-published-fill: #56789a;'), 'scoped token CSS must appear in SSR head')
    assert.ok(html.includes('published-row'), 'published generic Table must render its row')
    assert.match(html, /aria-label="Select all rows"/, 'published Table must name its select-all checkbox')
    assert.match(html, /aria-label="Select published-row"/, 'published Table must support row-specific selection labels')
    assert.match(html, /<input(?=[^>]*name="packed-listbox-value")(?=[^>]*value="0")/)
    assert.match(html, /<input(?=[^>]*name="packed-assignment")(?=[^>]*value="0")/)
    assert.match(html, pattern(/<(?=[^>]*id="packed-transfer")(?=[^>]*tw:outline-dotted)[^>]+>/))
    assert.match(html, pattern(/<(?=[^>]*role="option")(?=[^>]*tw:tracking-wide)[^>]+>/))
    const packedSelectTag = [...html.matchAll(/<button[^>]*>/g)].find(([tag]) => tag.includes('id="packed-select"'))?.[0]
    assert.ok(packedSelectTag, 'published Select trigger must render during SSR')
    assert.match(packedSelectTag, /aria-label="Published selection"/)
    assert.match(packedSelectTag, pattern(/tw:font-semibold/), 'ui.select must configure Select')
    assert.match(packedSelectTag, pattern(/tw:tracking-wide/), 'ui.select must receive Select\'s registered role')
    assert.ok(html.includes('Published select'), 'published generic Select must display its custom-key default')
    assert.match(html, /<input(?=[^>]*name="packed-choices")(?=[^>]*value="1")/, 'bare multiple must preserve the numeric array default')
    assert.match(html, /<input(?=[^>]*name="packed-role")(?=[^>]*value="admin")/, 'Select must submit a primitive string item value')
    assert.match(html, /<input(?=[^>]*name="packed-count")(?=[^>]*value="0")/, 'Select must preserve numeric zero from primitive items')
    assert.match(html, /<div[^>]*class="[^"]*font-semibold[^"]*tracking-wide[^"]*"[^>]*>(?:<!---->)*<input(?=[^>]*id="packed-autocomplete-forced")(?=[^>]*aria-label="Published suggestion")(?=[^>]*value="Published select")/, 'ui.select must configure Autocomplete through the shared recipe')
    assert.match(html, /<input(?=[^>]*name="packed-forced-choice")(?=[^>]*value="1")/)
    assert.match(html, /<input(?=[^>]*name="packed-primitive-suggestion")(?=[^>]*value="0")/, 'Autocomplete must preserve numeric zero from primitive suggestions')
    assert.match(html, /<input(?=[^>]*id="packed-autocomplete-created")(?=[^>]*aria-label="Published free text")(?=[^>]*value="Created text")/)
    assert.match(html, /<form[^>]*id="packed-external-form"/, 'an installed consumer must render a third-party form library fixture during SSR')
    assert.match(html, /<input(?=[^>]*id="packed-external-email")(?=[^>]*name="email")/, 'generated Input must retain the form library field name')
    assert.match(html, /<input(?=[^>]*name="plan")(?=[^>]*value="0")/, 'generated Select must retain numeric zero for a form library')
    assert.match(html, /<input(?=[^>]*id="packed-external-quantity")(?=[^>]*name="quantity")(?=[^>]*value="1")/, 'generated InputNumber must render the library initial value')
    assert.match(html, /<div(?=[^>]*id="packed-empty-state")[^>]+>[\s\S]*?No published projects/, 'published EmptyState must render its content during SSR')
    assert.match(html, /<button(?=[^>]*id="packed-editable")[^>]+>.*Published title/s, 'published Editable must render its saved text during SSR')
    const stylesheets = [...html.matchAll(/<link [^>]+>/g)]
      .filter(([tag]) => tag.includes('rel="stylesheet"'))
      .map(([tag]) => tag.match(/href="([^"]+)"/)?.[1])
    assert.ok(stylesheets.length > 0)
    const css = (await Promise.all(stylesheets.map(async (href) => {
      assert.ok(href)
      const result = await fetch(new URL(href, url))
      assert.equal(result.status, 200)
      return result.text()
    }))).join('\n')
    const cssPrefix = prefixed ? 'tw\\:' : ''
    const breakpoint = prefixed ? 'tablet' : 'laptop'
    assert.ok(css.includes(`.${cssPrefix}inline-flex`), 'published JS/Vue recipes must be scanned')
    assert.ok(css.includes(`.${cssPrefix}animate-in`), 'published animation candidates must be compiled')
    assert.ok(css.includes(`--${prefixed ? 'tw-' : ''}breakpoint-${breakpoint}:60rem`), 'host breakpoint must be emitted')
    assert.ok(css.includes(`--selaras-adaptive-breakpoint:var(--${prefixed ? 'tw-' : ''}breakpoint-${breakpoint})`), 'generated inputs must use current consumer options')
    assert.ok(css.includes('--selaras-resolved-color-published-fill:var(--selaras-color-published-fill,#123456)'), 'generated CSS must contain the registered default')
    assert.ok(css.includes('--selaras-resolved-color-seeded-fill:var(--selaras-color-seeded-fill,#fd5e53)'), 'generated CSS must preserve the seed as the resting fill')
    assert.ok(css.includes('--selaras-resolved-color-secondary-fill:var(--selaras-color-secondary-fill,#123456)'), 'module options must replace a built-in default recipe')
    assert.ok(css.includes('--_selaras-color-fill:var(--selaras-color-published-fill,var(--selaras-resolved-color-published-fill))'), 'generated CSS must bind selected roles through local inputs and public reads')
    assert.ok(css.includes(':root.dark [data-selaras-theme]'), 'generated CSS must contain dark resolved role reads')
    const cssBytes = Buffer.byteLength(css)
    const gzipBytes = gzipSync(css).byteLength
    const budget = cssSizeBudgets[prefixed ? 'prefixed' : 'unprefixed']
    // Installed consumers currently emit about 149 KB / 20 KB gzip with a
    // prefix and 154 KB / 21 KB gzip without one. Allow modest headroom for
    // build-environment differences while keeping both size guards active.
    assert.ok(cssBytes <= budget.cssBytes, `compiled CSS is ${cssBytes} bytes / ${gzipBytes} gzip`)
    assert.ok(gzipBytes <= budget.gzipBytes, `compiled CSS is ${gzipBytes} gzip bytes`)
    console.log(`[packed] SSR, generated defaults/tokens, Table and CSS passed (${Buffer.byteLength(css)} bytes / ${gzipSync(css).byteLength} gzip)`)
    if (process.env.SELARAS_PACKED_BROWSER) {
      const browser = await chromium.launch({ executablePath: process.env.SELARAS_PACKED_BROWSER_EXECUTABLE_PATH })
      try {
        const page = await browser.newPage({ viewport: { width: 959, height: 800 } })
        const issues = []
        page.on('pageerror', error => issues.push(error.message))
        page.on('console', (message) => {
          if (/hydration|mismatch|\[Selaras\]/i.test(message.text()))
            issues.push(message.text())
        })
        await page.goto(url)
        await page.locator('#packed-responsive').waitFor({ state: 'hidden' })
        const rowCheckbox = page.locator('#packed-selection').getByRole('checkbox', { name: 'Select published-row', exact: true })
        const allCheckbox = page.locator('#packed-selection').getByRole('checkbox', { name: 'Select all rows', exact: true })
        await rowCheckbox.press('Space')
        assert.equal(await rowCheckbox.getAttribute('aria-checked'), 'true')
        await allCheckbox.press('Space')
        assert.equal(await rowCheckbox.getAttribute('aria-checked'), 'false')
        await page.locator('#packed-editable').click()
        const editor = page.locator('input#packed-editable')
        await editor.fill('Published edited title')
        await editor.press('Escape')
        assert.equal(await page.locator('#packed-editable').textContent(), 'Published title')
        await page.locator('#packed-editable').click()
        await editor.fill('Published edited title')
        await editor.press('Enter')
        assert.equal(await page.locator('#packed-editable').textContent(), 'Published edited title')
        const themedClass = value => `${prefixed ? 'tw:' : ''}${value}`
        async function hasRecipe(selector, value) {
          const element = page.locator(selector)
          await element.waitFor({ state: 'visible' })
          assert.ok(await element.evaluate((node, cls) => node.classList.contains(cls), themedClass(value)), `${selector} must receive ${value}`)
        }
        await hasRecipe('#remaining-file-tree li li button', 'tracking-widest')
        await hasRecipe('#remaining-table button[aria-label="Expand row"]', 'outline-offset-4')
        await hasRecipe('#remaining-table th[aria-sort]', 'tracking-widest')
        await page.locator('#remaining-open-alert').click()
        await hasRecipe('[data-testid="remaining-alert"]', 'outline-dashed')
        await page.getByRole('button', { name: 'Cancel', exact: true }).click()
        await page.locator('[data-testid="remaining-alert"]').waitFor({ state: 'hidden' })
        await page.locator('#remaining-open-palette').click()
        await hasRecipe('[data-testid="remaining-palette"]', 'outline-solid')
        await page.keyboard.press('Escape')
        await page.locator('[data-testid="remaining-palette"]').waitFor({ state: 'hidden' })
        await page.locator('[data-testid="remaining-date-field"] button').last().click()
        await hasRecipe('[data-testid="remaining-date-mobile"]', 'outline-offset-4')
        await hasRecipe('[data-testid="remaining-date-heading"]', 'tracking-widest')
        await page.keyboard.press('Escape')
        await page.locator('[data-testid="remaining-date-mobile"]').waitFor({ state: 'hidden' })
        await page.setViewportSize({ width: 1200, height: 800 })
        await page.locator('#packed-responsive').waitFor({ state: 'visible' })
        await page.locator('[data-testid="remaining-date-field"] button').last().click()
        await hasRecipe('[data-testid="remaining-date-heading"]', 'tracking-widest')
        assert.equal(await page.locator('[data-testid="remaining-date-mobile"]').count(), 0)
        await page.keyboard.press('Escape')
        await page.locator('[data-testid="remaining-date-heading"]').waitFor({ state: 'hidden' })
        await page.setViewportSize({ width: 959, height: 800 })
        await page.locator('#packed-responsive').waitFor({ state: 'hidden' })
        const functionalInput = page.locator('#packed-functional-input')
        assert.equal(await functionalInput.evaluate(element => getComputedStyle(element).backgroundColor), 'rgb(240, 241, 242)')
        assert.equal(await functionalInput.evaluate(element => getComputedStyle(element).color), 'rgb(21, 22, 23)')
        const seededButton = page.locator('#packed-seed')
        assert.equal(await seededButton.evaluate(element => getComputedStyle(element).backgroundColor), 'rgb(253, 94, 83)')
        assert.equal(await seededButton.evaluate(element => getComputedStyle(element).color), 'rgb(0, 0, 0)')
        assert.equal(await page.locator('#packed-role-read').evaluate(element => getComputedStyle(element).color), 'rgb(35, 69, 103)')
        assert.equal(await page.locator('#packed-scoped-role-read').evaluate(element => getComputedStyle(element).color), 'rgb(86, 120, 154)')
        await page.locator('html').evaluate(element => element.classList.add('dark'))
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#packed-functional-input')).backgroundColor === 'rgb(31, 32, 33)')
        assert.equal(await functionalInput.evaluate(element => getComputedStyle(element).color), 'rgb(220, 221, 222)')
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#packed-seed')).backgroundColor === 'rgb(253, 94, 83)')
        assert.equal(await seededButton.evaluate(element => getComputedStyle(element).color), 'rgb(0, 0, 0)')
        await page.locator('html').evaluate(element => element.classList.remove('dark'))
        await page.addStyleTag({ content: 'html { font-size: 32px; }' })
        assert.equal(await page.locator('#packed-responsive').isVisible(), false)
        await page.setViewportSize({ width: 960, height: 800 })
        await page.locator('#packed-responsive').waitFor({ state: 'visible' })
        assert.equal(await page.locator('#packed-responsive').isVisible(), true)
        await page.locator('#packed-toast').evaluate(element => element.click())
        await page.waitForFunction((expectedClass) => {
          const toast = [...document.querySelectorAll('[data-selaras-color="published"]')].find(element => element.textContent.includes('Published global toast'))
          return toast
            && toast.classList.contains(expectedClass)
            && getComputedStyle(toast).backgroundColor !== 'rgb(240, 241, 242)'
        }, prefixed ? 'tw:tracking-widest' : 'tracking-widest')
        const externalForm = page.locator('#packed-external-form')
        const email = externalForm.getByLabel('Email', { exact: true })
        await email.fill('invalid')
        await email.press('Tab')
        await page.waitForFunction(() => document.querySelector('#packed-external-email')?.getAttribute('aria-invalid') === 'true')
        assert.equal(await email.getAttribute('aria-describedby'), 'packed-external-email-hint packed-external-email-error')
        await email.fill('reader@example.com')
        const quantity = externalForm.getByLabel('Quantity', { exact: true })
        await quantity.fill('2.5')
        await quantity.press('Tab')
        await externalForm.getByRole('button', { name: 'Submit external form', exact: true }).click()
        await page.waitForFunction(() => document.querySelector('[data-test="packed-external-submitted"]')?.textContent === '{"email":"reader@example.com","plan":0,"quantity":2.5}')
        const nativeValues = await externalForm.evaluate(form => Object.fromEntries(new FormData(form).entries()))
        assert.deepEqual(nativeValues, { email: 'reader@example.com', plan: '0', quantity: '2.5' })
        await externalForm.getByRole('button', { name: 'Reset external form', exact: true }).click()
        await page.waitForFunction(() => document.querySelector('#packed-external-quantity')?.value === '1')
        assert.equal(await email.inputValue(), '')
        assert.equal(await page.locator('#packed-external-email').getAttribute('aria-invalid'), null)
        assert.deepEqual(issues, [])
        console.log(`[packed] ${prefixed ? 'prefixed' : 'normal'} hydration and adaptive/CSS agreement passed`)
      }
      finally {
        await browser.close()
      }
    }
  }
  finally {
    if (server.exitCode === null) {
      server.kill('SIGTERM')
      await new Promise(resolve => server.once('exit', resolve))
    }
  }
}

try {
  // The compatibility runner builds first; packing must not rebuild or stub dist.
  const archive = readPackedArchive(run('create the publishable tarball', 'npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', consumerDir], rootDir))
  assert.ok(archive.files.some(file => file.path === 'dist/module.mjs'))
  assert.ok(!archive.files.some(file => file.path.startsWith('src/') || file.path.startsWith('.notes/')))
  cpSync(join(rootDir, 'test/fixtures/packed'), consumerDir, { recursive: true })
  const fixtureConfigPath = join(consumerDir, 'nuxt.config.ts')
  writeFileSync(fixtureConfigPath, packedNuxtConfig(readFileSync(fixtureConfigPath, 'utf8')))
  // Compile the same inference matrix through direct package imports and the
  // component declarations generated by this consumer's Nuxt module.
  const selectContract = readFileSync(join(rootDir, 'test/packed-select.vue'), 'utf8')
  const generatedSelectContract = selectContract.replace('import SSelect from \'@sewadah/selaras/components/Select.vue\'\n', '')
  assert.notEqual(generatedSelectContract, selectContract, 'generated component checks must remove the direct Select import')
  writeFileSync(join(consumerDir, 'select-direct.vue'), selectContract)
  writeFileSync(join(consumerDir, 'select-generated.vue'), generatedSelectContract)
  const listContract = readFileSync(join(rootDir, 'test/packed-list-controls.vue'), 'utf8')
  const generatedListContract = listContract
    .replace('import SListbox from \'@sewadah/selaras/components/Listbox.vue\'\n', '')
    .replace('import STransferList from \'@sewadah/selaras/components/TransferList.vue\'\n', '')
  assert.notEqual(generatedListContract, listContract)
  writeFileSync(join(consumerDir, 'list-controls-direct.vue'), listContract)
  writeFileSync(join(consumerDir, 'list-controls-generated.vue'), generatedListContract)
  cpSync(join(rootDir, 'test/packed-types.ts'), join(consumerDir, 'public-contracts.ts'))
  const autocompleteContract = readFileSync(join(rootDir, 'test/packed-autocomplete.vue'), 'utf8')
  const generatedAutocompleteContract = autocompleteContract.replace('import SAutocomplete from \'@sewadah/selaras/components/Autocomplete.vue\'\n', '')
  assert.notEqual(generatedAutocompleteContract, autocompleteContract, 'generated component checks must remove the direct Autocomplete import')
  writeFileSync(join(consumerDir, 'autocomplete-direct.vue'), autocompleteContract)
  writeFileSync(join(consumerDir, 'autocomplete-generated.vue'), generatedAutocompleteContract)
  const adornmentContract = readFileSync(join(rootDir, 'test/packed-field-adornments.vue'), 'utf8')
  const generatedAdornmentContract = adornmentContract.replace(/^import S\w+ from '@sewadah\/selaras\/components\/\w+\.vue'\n/gm, '')
  assert.notEqual(generatedAdornmentContract, adornmentContract)
  writeFileSync(join(consumerDir, 'field-adornments-direct.vue'), adornmentContract)
  writeFileSync(join(consumerDir, 'field-adornments-generated.vue'), generatedAdornmentContract)
  const editableContract = readFileSync(join(rootDir, 'test/packed-editable.vue'), 'utf8')
  const generatedEditableContract = editableContract.replace('import SEditable from \'@sewadah/selaras/components/Editable.vue\'\n', '')
  assert.notEqual(generatedEditableContract, editableContract)
  writeFileSync(join(consumerDir, 'editable-direct.vue'), editableContract)
  writeFileSync(join(consumerDir, 'editable-generated.vue'), generatedEditableContract)
  const sourceManifest = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf8'))
  const dependencies = packedNuxtDependencies(Object.fromEntries(
    ['nuxt', 'vee-validate', 'vue', 'tailwindcss', 'typescript', 'vue-tsc']
      .map(name => [name, installedManifest(name).version]),
  ))
  const overrides = packedNuxtOverrides(Object.fromEntries(Object.keys(sourceManifest.dependencies).map(name => [name, installedManifest(name).version])))
  dependencies[sourceManifest.name] = `file:./${archive.filename}`
  writeFileSync(join(consumerDir, 'package.json'), `${JSON.stringify({ name: 'selaras-packed-consumer', private: true, type: 'module', dependencies, overrides }, null, 2)}\n`)
  run('install the tarball in an isolated dependency graph', 'bun', ['install', '--ignore-scripts'])
  const consumerRequire = createRequire(join(consumerDir, 'package.json'))
  const packageEntry = realpathSync(fileURLToPath(run('resolve the public ESM module entry', process.execPath, [
    '--input-type=module',
    '-e',
    `console.log(import.meta.resolve(${JSON.stringify(sourceManifest.name)}))`,
  ]).trim()))
  assert.ok(!relative(consumerDir, packageEntry).startsWith('..'), 'package resolution must stay outside the repository')
  assert.ok(!existsSync(join(consumerDir, 'node_modules', sourceManifest.name, 'src')))
  run('reject package-private renderer imports', process.execPath, ['--input-type=module', '--eval', `
    import(${JSON.stringify(`${sourceManifest.name}/components/ModalRenderer.vue`)})
      .then(() => process.exit(1))
      .catch((error) => { if (error.code !== 'ERR_PACKAGE_PATH_NOT_EXPORTED') throw error })
  `])
  const defaultTokens = JSON.parse(run('load the published default DTCG token source', process.execPath, [
    '--input-type=module',
    '-e',
    `import tokens from ${JSON.stringify(`${sourceManifest.name}/tokens/default-colors.tokens.json`)} with { type: 'json' }; console.log(JSON.stringify(tokens))`,
  ]))
  assert.equal(defaultTokens.color.$type, 'color')
  assert.equal(defaultTokens.color.palette.indigo['500'].$value.colorSpace, 'oklch')
  console.log(`[packed] Nuxt ${installedPackedNuxt(consumerRequire)}, Vue ${dependencies.vue}, Tailwind ${dependencies.tailwindcss}`)
  const nuxtCli = join(dirname(consumerRequire.resolve('nuxt/package.json')), 'bin/nuxt.mjs')
  run('build a fresh consumer without a separate prepare step', process.execPath, [nuxtCli, 'build'])
  // Nuxt 5 generates the component declarations under types/.
  const componentTypes = ['.nuxt/components.d.ts', '.nuxt/types/components.d.ts'].map(path => join(consumerDir, path)).find(path => existsSync(path))
  assert.ok(componentTypes, 'Nuxt must generate component declarations')
  const generatedComponents = readFileSync(componentTypes, 'utf8')
  for (const publicName of ['SColumn', 'SColumnGroup'])
    assert.match(generatedComponents, new RegExp(`\\b${publicName}\\b`), `${publicName} must be registered from the published package`)
  const generatedImports = readFileSync(join(consumerDir, '.nuxt/imports.d.ts'), 'utf8')
  for (const publicName of ['useCommandPalette', 'useDrawer', 'useIcons', 'useLocale', 'useMessages', 'useModal', 'useRippleEnabled', 'useSlideover', 'createTableColumnHelper', 'useToast'])
    assert.match(generatedImports, new RegExp(`\\b${publicName}\\b`), `${publicName} must remain a public Nuxt auto-import`)
  for (const internalName of ['provideFormField', 'useFormField', 'useIsMobile', 'useTable', 'useComboboxSelect', 'flattenItems', 'isOptionGroup'])
    assert.doesNotMatch(generatedImports, new RegExp(`\\b${internalName}\\b`), `${internalName} must remain internal`)
  const generatedRoles = readFileSync(join(consumerDir, '.nuxt/selaras-color-roles.d.ts'), 'utf8')
  assert.ok(generatedRoles.includes('"published": true'))
  assert.ok(generatedRoles.includes('"seeded": true'))
  assert.ok(generatedRoles.includes('"published-accent": true'), 'legal kebab-case roles must generate valid TypeScript members')
  assert.doesNotMatch(generatedRoles, /"(?:premium|enterprise)": true/, 'generated roles must belong to this consumer')
  const vueTsc = join(dirname(consumerRequire.resolve('vue-tsc/package.json')), 'bin/vue-tsc.js')
  run('type-check generated roles and published component contracts', process.execPath, [vueTsc, '--noEmit', '--project', 'tsconfig.json'])
  await inspectSsr()
  const configPath = join(consumerDir, 'nuxt.config.ts')
  writeFileSync(configPath, readFileSync(configPath, 'utf8').replace('classPrefix: \'tw\'', 'classPrefix: undefined').replace('breakpoint: \'tablet\'', 'breakpoint: \'laptop\''))
  const cssPath = join(consumerDir, 'main.css')
  writeFileSync(cssPath, readFileSync(cssPath, 'utf8').replace(' prefix(tw)', '').replace('--breakpoint-tablet', '--breakpoint-laptop'))
  const appPath = join(consumerDir, 'app.vue')
  writeFileSync(appPath, readFileSync(appPath, 'utf8')
    .replace('tw:hidden tw:tablet:block', 'hidden laptop:block')
    .replaceAll('tw:text-[var(--selaras-resolved-color-', 'text-[var(--selaras-resolved-color-'))
  run('rebuild changed prefix and breakpoint options without prepare', process.execPath, [nuxtCli, 'build'])
  await inspectSsr(false)
  const explicitConfig = `import { defineColor } from '@sewadah/selaras/theme'

const color = defineColor({
  light: { fill: '#123456', onFill: '#ffffff', subtle: '#ddeeff', onSubtle: '#112233', text: '#234567', border: '#345678' },
  dark: { fill: '#abcdef', onFill: '#112233', subtle: '#223344', onSubtle: '#ddeeff', text: '#cdefab', border: '#bcdefa' },
})

const brand = defineColor({
  light: { fill: '#456789', onFill: '#ffffff', subtle: '#e5edf5', onSubtle: '#132b43', text: '#345678', border: '#456789' },
  dark: { fill: '#89abcd', onFill: '#102030', subtle: '#1d344b', onSubtle: '#e5edf5', text: '#bcdcef', border: '#9abada' },
})

export default defineNuxtConfig({
  modules: ['@sewadah/selaras'],
  compatibilityDate: '2026-09-13',
  selaras: { classPrefix: 'tw', adaptive: { breakpoint: 'tablet' }, theme: { colors: { primary: color, secondary: color, success: color, info: color, warning: color, danger: color, neutral: color, brand } } },
  css: ['~/main.css'],
})
`
  const explicitApp = `<template>
  <SApp>
    <SButton id="explicit-primary">Primary</SButton>
    <SModal :open="true" :transition="false" title="Structural theme">
      <SButton id="explicit-brand" color="brand">Brand</SButton>
    </SModal>
  </SApp>
</template>
`
  const explicitCss = prefixed => `@import "tailwindcss"${prefixed ? ' prefix(tw)' : ''};
@import "@sewadah/selaras/structural.css";
@import "#selaras/tailwind.css";

@theme {
  --breakpoint-${prefixed ? 'tablet' : 'laptop'}: 60rem;
}

:root {
  --selaras-surface-default: #f8fafc;
  --selaras-surface-elevated: #f1f5f9;
  --selaras-surface-inverted: #0f172a;
  --selaras-text-default: #0f172a;
  --selaras-text-muted: #475569;
  --selaras-text-inverted: #f8fafc;
  --selaras-border-default: #cbd5e1;
  --selaras-border-muted: #e2e8f0;
  --selaras-border-hover: #94a3b8;
  --selaras-scrim: rgb(15 23 42 / .5);
}
`
  writeFileSync(configPath, packedNuxtConfig(explicitConfig))
  writeFileSync(cssPath, explicitCss(true))
  writeFileSync(appPath, explicitApp)
  // This fixture starts as the broad published-consumer app, whose runtime
  // token overrides deliberately exercise another contract. A complete
  // structural theme must prove module recipes and CSS inputs alone, so erase
  // those inherited runtime values before the two explicit-theme builds.
  writeFileSync(join(consumerDir, 'app.config.ts'), 'export default defineAppConfig({})\n')
  run('build a prefixed fully explicit structural-theme consumer', process.execPath, [nuxtCli, 'build'])
  await inspectSsr(true, true)
  writeFileSync(configPath, packedNuxtConfig(explicitConfig.replace('classPrefix: \'tw\'', 'classPrefix: undefined').replace('breakpoint: \'tablet\'', 'breakpoint: \'laptop\'')))
  writeFileSync(cssPath, explicitCss(false))
  run('build a normal fully explicit structural-theme consumer', process.execPath, [nuxtCli, 'build'])
  await inspectSsr(false, true)
}
finally {
  rmSync(consumerDir, { recursive: true, force: true })
}
