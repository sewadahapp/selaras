import { mountSuspended } from '@nuxt/test-utils/runtime'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import Popover from '../../src/runtime/components/Popover.vue'

// PopoverContent renders through a real Teleport to document.body (not
// stubbed in this test environment), so its content is invisible to
// `wrapper.find`/`findAll` - query document.body directly instead. Each
// test unmounts its own wrapper so a later test's document.body query
// can't match a previous test's stale, already-torn-down node.
let wrapper: Awaited<ReturnType<typeof mountSuspended>> | undefined

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

describe('popover', () => {
  it('renders the content slot when open', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true },
      slots: { content: () => 'Popover body' },
    })

    // Reka loads the panel on first open, so it can arrive after mount.
    await vi.waitFor(() => expect(document.body.textContent).toContain('Popover body'))
  })

  it('renders nothing from the content slot when closed', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: false },
      slots: { default: () => 'Trigger', content: () => 'Popover body' },
    })

    expect(document.body.textContent).not.toContain('Popover body')
  })

  it('forwards escapeKeyDown so a consumer can preventDefault it', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true },
      slots: { content: () => 'Body' },
    })

    const content = document.body.querySelector('[role=dialog]')!
    content.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await wrapper.vm.$nextTick()

    const emitted = wrapper.emitted('escapeKeyDown')
    expect(emitted).toBeTruthy()
    expect(emitted![0]![0]).toBeInstanceOf(Event)
  })

  it('still emits escapeKeyDown when dismissible is false, but does not close', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true, dismissible: false },
      slots: { content: () => 'Body' },
    })

    const content = document.body.querySelector('[role=dialog]')!
    // cancelable: true matters here - see modal.test.ts's own note on why.
    content.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await wrapper.vm.$nextTick()

    expect(wrapper.emitted('escapeKeyDown')).toBeTruthy()
    expect(wrapper.emitted('update:open')).toBeUndefined()
  })

  it('does not close a controlled popover when the parent rejects update:open', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true },
      slots: { content: () => 'Body' },
    })

    const content = document.body.querySelector('[role=dialog]')!
    content.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await wrapper.vm.$nextTick()

    expect(wrapper.emitted('update:open')?.[0]).toEqual([false])
    expect(document.body.textContent).toContain('Body')
  })

  it('uses defaultOpen for an uncontrolled popover', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { defaultOpen: true },
      slots: { content: () => 'Body' },
    })

    await wrapper.vm.$nextTick()
    expect(document.body.textContent).toContain('Body')
  })

  it('non-modal (the default) + dismissible=false: focusing an outside element does not close it either', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const outside = document.createElement('button')
    outside.id = 'outside'
    outside.textContent = 'Outside'
    container.appendChild(outside)

    wrapper = await mountSuspended(Popover, {
      attachTo: container,
      props: { open: true, dismissible: false },
      slots: { content: () => 'Body' },
    })
    await new Promise(resolve => setTimeout(resolve, 50))

    outside.focus()
    await wrapper.vm.$nextTick()
    await new Promise(resolve => setTimeout(resolve, 50))

    expect(document.body.textContent).toContain('Body')
    expect(wrapper.emitted('update:open')).toBeUndefined()

    container.remove()
  })

  it('by default, closing the popover returns focus to its trigger', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    wrapper = await mountSuspended(Popover, {
      attachTo: container,
      props: { open: true },
      slots: { default: () => h('button', { id: 'trigger' }, 'Trigger'), content: () => h('button', { id: 'inside' }, 'Inside') },
    })
    await new Promise(resolve => setTimeout(resolve, 50))

    document.getElementById('inside')?.focus()
    expect(document.activeElement?.id).toBe('inside')

    await wrapper.setProps({ open: false })
    await new Promise(resolve => setTimeout(resolve, 50))

    expect(document.activeElement?.id).toBe('trigger')

    container.remove()
  })

  // A popover that can open via hover rather than a deliberate click (see
  // NavigationMenuFlyoutTrigger.vue) needs to opt out of this - focus
  // landing back on a trigger nobody meant to focus can itself register as
  // focus moving "outside" whatever *other* popover is open by then,
  // closing that one too. See that component's own note for the full,
  // real-world failure sequence this was confirmed against.
  it('returnFocusOnClose=false: closing the popover leaves focus wherever it already was', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    wrapper = await mountSuspended(Popover, {
      attachTo: container,
      props: { open: true, returnFocusOnClose: false },
      slots: { default: () => h('button', { id: 'trigger' }, 'Trigger'), content: () => h('button', { id: 'inside' }, 'Inside') },
    })
    await new Promise(resolve => setTimeout(resolve, 50))

    document.getElementById('inside')?.focus()
    expect(document.activeElement?.id).toBe('inside')

    await wrapper.setProps({ open: false })
    await new Promise(resolve => setTimeout(resolve, 50))

    expect(document.activeElement?.id).not.toBe('trigger')

    container.remove()
  })

  it.each(['top', 'right', 'bottom', 'left'] as const)('side=%s reaches the underlying content classes', async (side) => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true, side },
      slots: { content: () => 'Body' },
    })

    // The content's own class list is theme-driven and orientation-agnostic
    // (data-[side=] classes cover every side at once) - what actually
    // varies per `side` is the `data-side` attribute Reka forwards to
    // Popper, which drives real positioning. Assert the prop reached
    // Reka itself.
    const content = document.body.querySelector('[role=dialog]')
    expect(content?.getAttribute('data-side')).toBe(side)
  })

  it('lets positioning override legacy side/align while keeping ui.content for styling', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true, side: 'bottom', align: 'center', positioning: { side: 'top', align: 'end' }, ui: { content: 'custom-panel' } },
      slots: { content: () => 'Body' },
    })

    const content = document.body.querySelector('[role=dialog]')
    expect(content?.getAttribute('data-side')).toBe('top')
    expect(content?.getAttribute('data-align')).toBe('end')
    expect(content?.classList.contains('custom-panel')).toBe(true)
  })

  it('renders inline when portal is false and supports a custom portal target', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true, portal: false },
      slots: { content: () => 'Inline body' },
    })
    expect(wrapper.find('[role=dialog]').text()).toContain('Inline body')
    wrapper.unmount()
    wrapper = undefined

    const target = document.createElement('div')
    target.id = 'popover-target'
    document.body.appendChild(target)
    try {
      wrapper = await mountSuspended(Popover, {
        props: { open: true, portal: '#popover-target' },
        slots: { content: () => 'Target body' },
      })
      expect(target.querySelector('[role=dialog]')?.textContent).toContain('Target body')
    }
    finally {
      wrapper?.unmount()
      wrapper = undefined
      target.remove()
    }
  })

  it('renders no arrow element by default', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true },
      slots: { content: () => 'Body' },
    })

    expect(document.body.querySelector('.fill-\\[var\\(--selaras-resolved-surface-default\\)\\]')).toBeFalsy()
  })

  it('arrow renders the pointer triangle', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true, arrow: { width: 16, height: 8, rounded: true, padding: 12 } },
      slots: { content: () => 'Body' },
    })

    const arrow = document.body.querySelector('.fill-\\[var\\(--selaras-resolved-surface-default\\)\\]')
    expect(arrow?.getAttribute('width')).toBe('16')
    expect(arrow?.getAttribute('height')).toBe('8')
  })

  it('modal="true" hides the rest of the page from assistive tech', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true, modal: true },
      slots: { content: () => 'Body' },
    })

    await vi.waitFor(() => expect(document.getElementById('__nuxt')?.getAttribute('aria-hidden')).toBe('true'))
  })

  it('is non-modal by default - does not hide the rest of the page', async () => {
    wrapper = await mountSuspended(Popover, {
      props: { open: true },
      slots: { content: () => 'Body' },
    })

    expect(document.getElementById('__nuxt')?.getAttribute('aria-hidden')).toBeNull()
  })

  it('uncontrolled (no open prop) opens on trigger click and tracks its own state independently of a sibling instance', async () => {
    const a = await mountSuspended(Popover, {
      slots: { default: () => h('button', 'Trigger A'), content: () => 'Body A' },
    })
    const b = await mountSuspended(Popover, {
      slots: { default: () => h('button', 'Trigger B'), content: () => 'Body B' },
    })

    await a.find('button').trigger('click')
    await a.vm.$nextTick()
    expect(document.body.textContent).toContain('Body A')
    expect(document.body.textContent).not.toContain('Body B')

    await b.find('button').trigger('click')
    await b.vm.$nextTick()
    expect(document.body.textContent).toContain('Body B')

    a.unmount()
    b.unmount()
  })
})
