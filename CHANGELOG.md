# Changelog

## v1.6.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-v1.5.1...selaras-v1.6.0)

### 🤖 Other changes

- Merge pull request #63 from sewadahapp/build/tailwind-variants-v4 ([c7cd6fa](https://github.com/sewadahapp/selaras/commit/c7cd6fab3011dda2cec871b91fc749b1b36d13d6))
- **build(deps):** upgrade tailwind-variants to v4 ([bc2ecbb](https://github.com/sewadahapp/selaras/commit/bc2ecbb2cae961363f643d1dae70830c6031a249))

## v1.5.1

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-v1.5.0...selaras-v1.5.1)

### 🚀 Enhancements

- **feat(mcp):** stabilize the tool API for v1 ([9be1458](https://github.com/sewadahapp/selaras/commit/9be145885a1b2f23a3fe104d4e87845e76d772c5))

### 🩹 Fixes

- **fix(select):** keep the no-results message out of the option role ([f3d12a9](https://github.com/sewadahapp/selaras/commit/f3d12a977dc9eafdbe14ab4f41f26aa43a1ac7c6))

### 📖 Documentation

- **docs(navigation-menu):** use an interface in metadata examples ([3d963b3](https://github.com/sewadahapp/selaras/commit/3d963b3610ee6ccf5627f2dc213ee54cd167807f))
- **docs(menus):** move upgrade guidance into component guides ([0671538](https://github.com/sewadahapp/selaras/commit/06715388564217f4ebe658ae322b54b7ed2110e6))
- **docs(menus):** clarify item metadata and v1.5 upgrade behavior ([9257efe](https://github.com/sewadahapp/selaras/commit/9257efea300ab26b8c3df30baf33b61396108a63))

### 🤖 Other changes

- Merge pull request #60 from sewadahapp/build/dependency-refresh ([1a59b40](https://github.com/sewadahapp/selaras/commit/1a59b40287f466546b4d639482c93c69496a8d7d))
- **build(deps):** refresh the lockfile within current ranges ([b6b0ff1](https://github.com/sewadahapp/selaras/commit/b6b0ff15eadd05cc5ee778c03a938dec0cd62431))
- Merge pull request #59 from sewadahapp/feat/mcp-v1-readiness ([83b8b4a](https://github.com/sewadahapp/selaras/commit/83b8b4a79403c4fb2dea02331f3b339542ec12ef))
- Merge pull request #58 from sewadahapp/docs/menu-v15-guidance ([a15c1b5](https://github.com/sewadahapp/selaras/commit/a15c1b5739ad0e604197f538bf7cd1d48fbc9f5c))

## v1.5.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-v1.4.0...selaras-v1.5.0)

### 🚀 Enhancements

- **feat(scroll-area):** expose viewport and type scrollbar options ([5452a40](https://github.com/sewadahapp/selaras/commit/5452a406829e7b45edf2ca873a64f11e8ba7dd87))
- **feat(menus):** support checkbox and radio items ([262a90c](https://github.com/sewadahapp/selaras/commit/262a90c9a812b24adfe1c3ceefe11d1a164bb8ad))
- **feat(navigation-menu):** support stable keys and typed item metadata ([71cfd52](https://github.com/sewadahapp/selaras/commit/71cfd5281714f2271594583ccac0687ae13c91e3))

### 🩹 Fixes

- **fix(clipboard):** preserve the v1 message registry type ([b7eb46f](https://github.com/sewadahapp/selaras/commit/b7eb46fc87a6f777405062eb39f7d8f9a68b97a0))
- **fix(menus):** preserve v1 action item property types ([28198ad](https://github.com/sewadahapp/selaras/commit/28198ad34917c869024937580945a02ea236ae2c))
- **fix(navigation-menu):** preserve component instance typing ([3208917](https://github.com/sewadahapp/selaras/commit/3208917fb1ecbb1a7ba722f62acbce4343594035))
- **fix(menus):** preserve action items with app-defined types ([af05825](https://github.com/sewadahapp/selaras/commit/af05825e0c7bef4d2118e3e83ddd2ec9a1000bdc))
- **fix(clipboard):** report code copy outcomes accessibly ([48fc05e](https://github.com/sewadahapp/selaras/commit/48fc05eabdbedd14501e180a261a057b36eafe35))
- **fix(forms):** forward native input and textarea attributes ([731120a](https://github.com/sewadahapp/selaras/commit/731120ae75e472e317a1dac796de505a3a6cd48b))

### 📖 Documentation

- **docs(theme):** keep foundation palette overrides in compiled CSS ([b854907](https://github.com/sewadahapp/selaras/commit/b8549071f40b11b7edbbf2a096c30b8cc89e062b))

### 🤖 Other changes

- Merge pull request #57 from sewadahapp/feat/scroll-area-viewport-options ([3577cd7](https://github.com/sewadahapp/selaras/commit/3577cd70d2596ba32f973201e211bfbe75f3fa88))
- Merge pull request #56 from sewadahapp/fix/code-copy-feedback ([658f2a3](https://github.com/sewadahapp/selaras/commit/658f2a37c85c033ba01a46b385f41341612cf69e))
- Merge master into fix/code-copy-feedback ([75c40d3](https://github.com/sewadahapp/selaras/commit/75c40d32784a1664f90dac222740d4e81a234bab))
- Merge pull request #55 from sewadahapp/feat/menu-checkbox-radio-items ([c29512e](https://github.com/sewadahapp/selaras/commit/c29512ead8d2809b29c7b8f8b52b35651d59d1e7))
- Merge pull request #54 from sewadahapp/feat/navigation-menu-identity-meta ([ffc9f27](https://github.com/sewadahapp/selaras/commit/ffc9f27310ab60c4c2dc763296fc416c291bb08e))
- Merge pull request #53 from sewadahapp/fix/native-field-attributes ([b472c88](https://github.com/sewadahapp/selaras/commit/b472c88aa63d73a4204d42eb67a6a432705dec1c))
- Merge pull request #52 from sewadahapp/docs/static-foundation-palette ([9c0ca3e](https://github.com/sewadahapp/selaras/commit/9c0ca3ea06eb3aeb0d28777ea57d52d9f2579d56))

## v1.4.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-v1.3.0...selaras-v1.4.0)

### 🚀 Enhancements

- **feat(select):** seed search from printable key on focused closed trigger ([0168596](https://github.com/sewadahapp/selaras/commit/0168596d6c6bac814efffc80604695da72c1862d))
- **feat(command-palette):** expose search term and support external results ([caf2023](https://github.com/sewadahapp/selaras/commit/caf2023d5ef6bf5f2bbaaded567cd3f00e840535))

### 🩹 Fixes

- **fix(select):** leave search unchanged when opening is declined ([850c8f2](https://github.com/sewadahapp/selaras/commit/850c8f2c8d66122cf25b48bc6ac427576cb27cfb))
- **fix(input):** hide native search cancel when clearable renders its own button ([a84c953](https://github.com/sewadahapp/selaras/commit/a84c953edbccf80ee5cfd64bc2cfb29a8805f39c))

### 📖 Documentation

- **docs(command-palette):** complete external search examples ([b085be1](https://github.com/sewadahapp/selaras/commit/b085be188c10677f2f93eb243f67ec0baa92c174))

### 🤖 Other changes

- Merge pull request #45 from sewadahapp/fix/searchable-select-typeahead ([cb79304](https://github.com/sewadahapp/selaras/commit/cb793042e6b67525c55a7cfd63e2fb682a7914b9))
- Merge pull request #44 from sewadahapp/feat/command-palette-server-search ([69c95f6](https://github.com/sewadahapp/selaras/commit/69c95f69ccb3986f92802bd0ef7f6220a0d8248a))
- Merge pull request #43 from sewadahapp/fix/input-search-clear-control ([9fc4ecd](https://github.com/sewadahapp/selaras/commit/9fc4ecd7b541a7245027bf471f805b5fbdbcd5ef))

## v1.3.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-v1.2.0...selaras-v1.3.0)

### 🚀 Enhancements

- **feat(dashboard):** allow custom layout storage ([b770056](https://github.com/sewadahapp/selaras/commit/b77005665d0a4111b8939fa7d4193f0fb0ed1997))

### 🤖 Other changes

- Merge pull request #37 from sewadahapp/fix/dashboard-group-storage-override ([f0711c4](https://github.com/sewadahapp/selaras/commit/f0711c4599effbe54aa0175d82240c21c6c31eba))

## v1.2.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-v1.1.0...selaras-v1.2.0)

### 🚀 Enhancements

- **feat(badge):** add rounded count shape ([81a29f0](https://github.com/sewadahapp/selaras/commit/81a29f0e87212039985dfeefee754fed43469e03))

### 🩹 Fixes

- **fix(badge):** preserve count badge corner radius ([d8bfaa1](https://github.com/sewadahapp/selaras/commit/d8bfaa174eb7a81e6258a68decd7442c0b50ef83))
- **fix(badge):** round numeric count labels by default ([5bf4eac](https://github.com/sewadahapp/selaras/commit/5bf4eac4ccdd1bf435118cf7cfba5bc743ee3806))
- **fix(docs):** align public APIs and agent component discovery ([9c95ba4](https://github.com/sewadahapp/selaras/commit/9c95ba4d2f9b1649fc334db4aabf796f5359a386))
- **fix(table):** label selection checkboxes for accessibility ([c04a2bf](https://github.com/sewadahapp/selaras/commit/c04a2bfd6963ef75e0c3c84217f8a5789b29dcc6))
- **fix(date-picker):** share field styling across trigger modes ([8ccf18b](https://github.com/sewadahapp/selaras/commit/8ccf18bb47a2d67403e83b0e5c572b42b5ad68eb))

### 📖 Documentation

- **docs:** add migration and package version links ([824beac](https://github.com/sewadahapp/selaras/commit/824beaca479e6c091ea4845eaaad39cf1ee8570e))
- **docs(badge):** clarify numeric count heading ([fd4198c](https://github.com/sewadahapp/selaras/commit/fd4198cb858b006bb63a9a53320b36e3e48c9c51))
- **docs(id):** translate Overview/Agent-support section to Bahasa Indonesia ([178a85b](https://github.com/sewadahapp/selaras/commit/178a85ba8b8e32773dc97c073c8751426b6a66f9))
- **docs(id):** translate Composites section to Bahasa Indonesia ([08c3bdd](https://github.com/sewadahapp/selaras/commit/08c3bdd6487148b7d69567719ffc0980271ed204))
- **docs(id):** translate Blocks section to Bahasa Indonesia ([e11be41](https://github.com/sewadahapp/selaras/commit/e11be41b600cb16aca6e834b96a49383d1564b64))
- **docs(id):** translate Utilities section to Bahasa Indonesia ([53ae62e](https://github.com/sewadahapp/selaras/commit/53ae62e1457c22b4e626c90916e95a7181e3c4ac))
- **docs(id):** translate Components/Typography section to Bahasa Indonesia ([7d1caa6](https://github.com/sewadahapp/selaras/commit/7d1caa63b11c2cfffd414aacd74e68eb1459f038))
- **docs(id):** translate Components/Overlays section to Bahasa Indonesia ([da5fb65](https://github.com/sewadahapp/selaras/commit/da5fb6551a0e5461f09db06c0cd058f8e2b69c6b))
- **docs(id):** translate Components/Navigation section to Bahasa Indonesia ([fce94c7](https://github.com/sewadahapp/selaras/commit/fce94c7973d457100ebf870621ebb0763999e8a2))
- **docs(id):** translate Components/Layout section to Bahasa Indonesia ([6427ba4](https://github.com/sewadahapp/selaras/commit/6427ba41c59e311c32519e532ea7d16153261fbe))
- **docs(id):** translate Components/Data section to Bahasa Indonesia ([1dc45ec](https://github.com/sewadahapp/selaras/commit/1dc45ece47808059ddb0b72b1efc62f7d6fb9105))
- **docs(id):** translate remaining Components/Forms pages to Bahasa Indonesia ([270a49a](https://github.com/sewadahapp/selaras/commit/270a49a52c08ae7f1326b87178037f2d04bba508))
- **docs(id):** translate Components/Forms core controls to Bahasa Indonesia ([3d4d541](https://github.com/sewadahapp/selaras/commit/3d4d54154f1c10afdd1b12d0cb94bf436cafd1ef))
- **docs(id):** translate Components/Elements section to Bahasa Indonesia ([c748044](https://github.com/sewadahapp/selaras/commit/c748044f4b7764fc9236a8ce52f1071b15dd8191))
- **docs(id):** translate essential guides to Bahasa Indonesia ([e3b3f74](https://github.com/sewadahapp/selaras/commit/e3b3f74c1f34e2548724ab99e79e2f5da5d95487))
- **docs(i18n):** add EN/ID localization infrastructure ([6b81981](https://github.com/sewadahapp/selaras/commit/6b819818be0ded51644277c803dc2b0ee1463a12))
- **docs(changelog):** publish package release histories ([7415ca0](https://github.com/sewadahapp/selaras/commit/7415ca07ec23b6cf9d736090a4cbb22534895f40))

### 🤖 Other changes

- Merge pull request #32 from sewadahapp/docs/readme-v1-links ([dfdb5b7](https://github.com/sewadahapp/selaras/commit/dfdb5b7b325f745d113c0d4632cf1dadff70fe12))
- Merge pull request #31 from sewadahapp/fix/badge-count-default-shape ([52d2b2b](https://github.com/sewadahapp/selaras/commit/52d2b2b7ec8e48b416271b0a21fa9bed86f646bb))
- Merge pull request #30 from sewadahapp/fix/badge-rounded-count ([c76f7e7](https://github.com/sewadahapp/selaras/commit/c76f7e7470cff0b259a0bb664e53b23d5c61c235))
- Merge pull request #27 from sewadahapp/feat/docs-i18n-expanded ([9be0a40](https://github.com/sewadahapp/selaras/commit/9be0a4095a4fb01a344daedb53de06215fb54edd))
- Merge branch 'feat/docs-i18n-infrastructure' into feat/docs-i18n-expanded ([881a930](https://github.com/sewadahapp/selaras/commit/881a93061b8329d77048f8e288df567eb5caff9c))
- Merge pull request #26 from sewadahapp/docs/public-api-audit ([6eed73d](https://github.com/sewadahapp/selaras/commit/6eed73d6d67725cb756d47dd2931237ac434e104))
- Merge pull request #24 from sewadahapp/docs/changelog ([cd2300b](https://github.com/sewadahapp/selaras/commit/cd2300b470827bd0ca3d40009e0c701500709a86))

## v1.1.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.3.2...v1.1.0)

### 🚀 Enhancements

- **empty-state:** Add reusable empty states and examples ([b915695](https://github.com/sewadahapp/selaras/commit/b915695))

### 🩹 Fixes

- **release:** Add explicit all-package release selection ([8ac0d9b](https://github.com/sewadahapp/selaras/commit/8ac0d9b))
- **docs:** Restore dot grid pointer interaction ([3f8df1e](https://github.com/sewadahapp/selaras/commit/3f8df1e))
- **a11y:** Correct selection semantics and add browser checks ([3416404](https://github.com/sewadahapp/selaras/commit/3416404))
- **docs:** Preserve content at trailing-slash URLs ([24f55a6](https://github.com/sewadahapp/selaras/commit/24f55a6))
- **docs:** Restore future and nightly Nuxt compatibility ([272260e](https://github.com/sewadahapp/selaras/commit/272260e))

### 📖 Documentation

- Refresh v1 setup guide and package homepage ([f4ad42c](https://github.com/sewadahapp/selaras/commit/f4ad42c))

### ✅ Tests

- **compat:** Add Nuxt 5 checks and docs compatibility fixes ([9f6ca01](https://github.com/sewadahapp/selaras/commit/9f6ca01))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v1.0.0

<!-- selaras-release-summary -->

Selaras 1.0 freezes the Nuxt-first component, theme, and package contracts
developed before the stable release.

### Upgrade highlights

- Semantic color roles are registered at Nuxt build time and work across
  applicable components.
- Theme customization uses public `--selaras-*` inputs and
  `--selaras-resolved-*` effective reads; legacy `--ui-*` aliases are retired.
- Select, Autocomplete, DatePicker, and ColorPicker use the opt-in `adaptive`
  prop for their small-screen presentation.
- Controls follow `v-model`/`defaultValue` and
  `v-model:open`/`defaultOpen` ownership conventions.

Read the full [Migrating to 1.0 guide](https://selarasui.my.id/overview/migrating-to-1/)
before upgrading. The generated change list below remains the detailed
historical record.


[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.3.1...v1.0.0)

### 🚀 Enhancements

- **agent:** ⚠️  Move the MCP server into @sewadah/selaras-mcp ([d4f8848](https://github.com/sewadahapp/selaras/commit/d4f8848))
- **docs:** Redesign the homepage around four theming edits ([a9e508d](https://github.com/sewadahapp/selaras/commit/a9e508d))
- **docs:** Add templates catalogue and navigation ([3973c61](https://github.com/sewadahapp/selaras/commit/3973c61))

### 🩹 Fixes

- **release:** Stage changelogs only for selected packages ([ec0f11c](https://github.com/sewadahapp/selaras/commit/ec0f11c))
- **select:** Preserve search height with overflowing options ([4a71179](https://github.com/sewadahapp/selaras/commit/4a71179))
- **docs:** Recover stale tabs after deployment ([c7f7bdc](https://github.com/sewadahapp/selaras/commit/c7f7bdc))

### 📖 Documentation

- Describe Selaras as a Nuxt component library ([4869b74](https://github.com/sewadahapp/selaras/commit/4869b74))

### 📦 Build

- **deps:** Bump @nuxt/icon to v2 ([5076bed](https://github.com/sewadahapp/selaras/commit/5076bed))
- **deps:** Bump runtime dependencies and raise their minimums ([1a3b889](https://github.com/sewadahapp/selaras/commit/1a3b889))
- **deps:** Bump dev tooling within current majors ([17bdd8b](https://github.com/sewadahapp/selaras/commit/17bdd8b))
- **deps:** Bump vitest to v5 and happy-dom to v21 ([ebae6e2](https://github.com/sewadahapp/selaras/commit/ebae6e2))

### 🏡 Chore

- Stop tracking local design-tool context ([560713f](https://github.com/sewadahapp/selaras/commit/560713f))

### ✅ Tests

- **agent:** Resolve the packed server's dependencies from its own workspace ([4678a1d](https://github.com/sewadahapp/selaras/commit/4678a1d))

#### ⚠️ Breaking Changes

- **agent:** ⚠️  Move the MCP server into @sewadah/selaras-mcp ([d4f8848](https://github.com/sewadahapp/selaras/commit/d4f8848))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.10.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.3.0...v0.10.0)

### 🚀 Enhancements

- **editable:** Add inline text editing with draft controls ([078649e](https://github.com/sewadahapp/selaras/commit/078649e))
- **docs:** Redesign homepage with interactive previews ([878a542](https://github.com/sewadahapp/selaras/commit/878a542))
- **toolbar:** Add shared controls and editor blocks ([dc56fd8](https://github.com/sewadahapp/selaras/commit/dc56fd8))
- **docs:** Generate robots.txt with sitemap discovery ([a8e4ed6](https://github.com/sewadahapp/selaras/commit/a8e4ed6))
- **docs:** Declare explicit AI crawler access rules ([a2a624c](https://github.com/sewadahapp/selaras/commit/a2a624c))
- **docs:** Declare AI content usage preferences ([2434ffe](https://github.com/sewadahapp/selaras/commit/2434ffe))
- **docs:** Prepare Cloudflare Markdown negotiation rules ([7beb431](https://github.com/sewadahapp/selaras/commit/7beb431))

### 🩹 Fixes

- **listbox:** Reuse checkbox component for selection indicators ([1abf48b](https://github.com/sewadahapp/selaras/commit/1abf48b))
- **forms:** Align field and button heights across sizes ([818c325](https://github.com/sewadahapp/selaras/commit/818c325))
- **forms:** Unify clear button styling and behavior ([c669eb3](https://github.com/sewadahapp/selaras/commit/c669eb3))
- **docs:** Make editor read-only labels clickable ([8c521f2](https://github.com/sewadahapp/selaras/commit/8c521f2))

### 📖 Documentation

- **agent:** Request optional source attribution ([e279f40](https://github.com/sewadahapp/selaras/commit/e279f40))

### 🤖 CI

- Enforce conventional commits and pre-commit checks ([1b5922f](https://github.com/sewadahapp/selaras/commit/1b5922f))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.9.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.2.3...v0.9.0)

### 🚀 Enhancements

- **forms:** Add leading and trailing content slots ([ebd0948](https://github.com/sewadahapp/selaras/commit/ebd0948))
- **docs:** Add Seirama branding and design kit ([9fd9f19](https://github.com/sewadahapp/selaras/commit/9fd9f19))
- **docs:** Add SEO metadata and static sharing images ([f6ec141](https://github.com/sewadahapp/selaras/commit/f6ec141))
- **docs:** Add error pages and local recovery boundaries ([371ed7a](https://github.com/sewadahapp/selaras/commit/371ed7a))
- **docs:** Add interactive application blocks ([102ee68](https://github.com/sewadahapp/selaras/commit/102ee68))

### 🩹 Fixes

- **docs:** Configure custom domain deployment ([b65908a](https://github.com/sewadahapp/selaras/commit/b65908a))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.8.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.2.2...v0.8.0)

### 🚀 Enhancements

- **forms:** Add listbox and transfer list ([e4ca547](https://github.com/sewadahapp/selaras/commit/e4ca547))

### 🩹 Fixes

- **color-mode:** Keep controls stable during hydration ([4ef0d71](https://github.com/sewadahapp/selaras/commit/4ef0d71))
- **avatar-group:** Flatten dynamic slot children ([9c68a66](https://github.com/sewadahapp/selaras/commit/9c68a66))
- **select:** Align selected option styles with listbox ([342eaf3](https://github.com/sewadahapp/selaras/commit/342eaf3))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.7.1

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-v0.7.0...v0.7.1)

### 🩹 Fixes

- **prose:** Keep table rows full width ([ffe4f8e](https://github.com/sewadahapp/selaras/commit/ffe4f8e))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.7.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.2.1...v0.7.0)

### 🚀 Enhancements

- **navigation-menu:** Add compact dropdown layout and alignment ([7f52659](https://github.com/sewadahapp/selaras/commit/7f52659))
- **prose:** Modernize code block headers and copy feedback ([134460a](https://github.com/sewadahapp/selaras/commit/134460a))

### 🩹 Fixes

- **navigation-menu:** Preserve collapsed section boundaries ([73d3027](https://github.com/sewadahapp/selaras/commit/73d3027))
- **table:** Draw one outer frame with gridlines ([a934012](https://github.com/sewadahapp/selaras/commit/a934012))
- **stepper:** Localize progress announcements ([3e076a3](https://github.com/sewadahapp/selaras/commit/3e076a3))
- **dev:** Sync local module before preparing docs ([cd92afa](https://github.com/sewadahapp/selaras/commit/cd92afa))
- **navigation:** Align connectors and reduce corner rounding ([86cb8d1](https://github.com/sewadahapp/selaras/commit/86cb8d1))
- **splitter:** Preserve pixel defaults before hydration ([a59596b](https://github.com/sewadahapp/selaras/commit/a59596b))
- **test:** Share CSS size budgets across consumer checks ([e39da81](https://github.com/sewadahapp/selaras/commit/e39da81))

### 📖 Documentation

- **dropdown:** Explain groups and separators ([ab6fde3](https://github.com/sewadahapp/selaras/commit/ab6fde3))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.6.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-v0.5.0...v0.6.0)

### 🩹 Fixes

- Improve collapsed navigation and sidebar controls ([6d071cb](https://github.com/sewadahapp/selaras/commit/6d071cb))

### 📖 Documentation

- **theming:** Explain border and surface contrast ([e0018de](https://github.com/sewadahapp/selaras/commit/e0018de))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.5.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.2.0...v0.5.0)

### 🩹 Fixes

- **dashboard:** Remove resize handle background stripe ([60e6f53](https://github.com/sewadahapp/selaras/commit/60e6f53))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.4.0

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.1.0...v0.4.0)

### 🚀 Enhancements

- **agent:** Add Selaras skill and local MCP server ([b15bc01](https://github.com/sewadahapp/selaras/commit/b15bc01))
- **docs:** Replace logo and favicon ([0ba8a12](https://github.com/sewadahapp/selaras/commit/0ba8a12))
- **docs:** Add device previews for adaptive interfaces ([dcd620f](https://github.com/sewadahapp/selaras/commit/dcd620f))
- **docs:** Provide reusable viewport preview component ([ccead99](https://github.com/sewadahapp/selaras/commit/ccead99))

### 🩹 Fixes

- **autocomplete:** Use a modal for adaptive mobile editing ([330540f](https://github.com/sewadahapp/selaras/commit/330540f))

### 📖 Documentation

- Organize overview guides and add agent documentation exports ([3f5537b](https://github.com/sewadahapp/selaras/commit/3f5537b))

### 📦 Build

- **docs:** Install local icon collections ([5f4fcaa](https://github.com/sewadahapp/selaras/commit/5f4fcaa))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.3.2

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.0.1...v0.3.2)

### 🚀 Enhancements

- **docs:** Redesign theme picker ([22cc5f2](https://github.com/sewadahapp/selaras/commit/22cc5f2))
- **code-group:** Add Bun package manager icon ([4d8c927](https://github.com/sewadahapp/selaras/commit/4d8c927))
- **select:** Support object options as values ([be2ae38](https://github.com/sewadahapp/selaras/commit/be2ae38))
- Add confirm service and refine component behavior ([f3cf73b](https://github.com/sewadahapp/selaras/commit/f3cf73b))
- **button:** Add subtle variant and underline links on hover ([62e77b3](https://github.com/sewadahapp/selaras/commit/62e77b3))
- **color-mode-switch:** Add switch for light and dark modes ([0fea5d4](https://github.com/sewadahapp/selaras/commit/0fea5d4))

### 🩹 Fixes

- **toast:** Carry a card's full background into its stacked cover ([d7c7562](https://github.com/sewadahapp/selaras/commit/d7c7562))
- **degung:** Drop the tree-connector rail and readable nav hover ([f712787](https://github.com/sewadahapp/selaras/commit/f712787))
- **degung:** Tone down the display text glow for readability ([a65a32a](https://github.com/sewadahapp/selaras/commit/a65a32a))
- **degung:** Collapse the rail's leftover gutter on nested nav rows ([e138ce8](https://github.com/sewadahapp/selaras/commit/e138ce8))
- **degung:** Apply the display look to every accordion, flatten nested groups ([38b8d20](https://github.com/sewadahapp/selaras/commit/38b8d20))
- **degung:** Use a fixed-pixel display rim inset instead of a percentage ([ac6567d](https://github.com/sewadahapp/selaras/commit/ac6567d))
- **degung:** Taper each display rim before its own corner ([4e025fe](https://github.com/sewadahapp/selaras/commit/4e025fe))
- **degung:** Join grouped buttons back into one segmented pill ([ca3a14e](https://github.com/sewadahapp/selaras/commit/ca3a14e))
- **theme:** Allow chip variant conditions ([2ecefb0](https://github.com/sewadahapp/selaras/commit/2ecefb0))
- **docs:** Remove default footer attribution ([5cd46ba](https://github.com/sewadahapp/selaras/commit/5cd46ba))
- **button:** Strengthen text variant hover colors ([586d38c](https://github.com/sewadahapp/selaras/commit/586d38c))
- **ci:** Allow headroom in packed consumer CSS budgets ([d1bd54a](https://github.com/sewadahapp/selaras/commit/d1bd54a))

### 📖 Documentation

- **degung:** Restyle the preset as rounded glossy hardware ([9be8a84](https://github.com/sewadahapp/selaras/commit/9be8a84))

### 🏡 Chore

- **dev:** Add Nix shell and limit test workers ([055c03d](https://github.com/sewadahapp/selaras/commit/055c03d))
- **scripts:** Run docs template from docs dev ([f743ad4](https://github.com/sewadahapp/selaras/commit/f743ad4))
- **test:** Restore default worker parallelism ([e4b7f59](https://github.com/sewadahapp/selaras/commit/e4b7f59))

### 🎨 Styles

- **degung:** Add display glow, screen highlight and selection color ([5a2897e](https://github.com/sewadahapp/selaras/commit/5a2897e))
- **degung:** Twin-edge display highlight, chrome pill slider thumb ([c385bb9](https://github.com/sewadahapp/selaras/commit/c385bb9))
- **degung:** Widen the slider thumb, tuck the display rim to all four edges ([8d51891](https://github.com/sewadahapp/selaras/commit/8d51891))
- **degung:** Tighten the display rim to a hairline ([ed8d531](https://github.com/sewadahapp/selaras/commit/ed8d531))
- **degung:** Enlarge the slider thumb, inset the display rim from the edge ([7530118](https://github.com/sewadahapp/selaras/commit/7530118))
- **degung:** Brighten, lengthen and thin the display rim highlight ([413cad5](https://github.com/sewadahapp/selaras/commit/413cad5))
- **docs:** Refine footer content and alignment ([d29b947](https://github.com/sewadahapp/selaras/commit/d29b947))
- **docs:** Refine footer and display finish ([31a9dae](https://github.com/sewadahapp/selaras/commit/31a9dae))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.3.1

[compare changes](https://github.com/sewadahapp/selaras/compare/selaras-docs-v1.0.0...v0.3.1)

### 🚀 Enhancements

- **release:** Ship a changelog with the docs layer ([8fe893c](https://github.com/sewadahapp/selaras/commit/8fe893c))
- **docs:** Add default powered by footer ([5a9b881](https://github.com/sewadahapp/selaras/commit/5a9b881))
- **tabs:** Add scrolling, vertical layout, and panel retention ([5b86c32](https://github.com/sewadahapp/selaras/commit/5b86c32))
- **theme:** Use white text for light intent fills ([f382884](https://github.com/sewadahapp/selaras/commit/f382884))
- **calendar:** Add composable schedule examples ([fc85fd0](https://github.com/sewadahapp/selaras/commit/fc85fd0))
- **form-field:** Add floating labels and grouped examples ([d5f8c9c](https://github.com/sewadahapp/selaras/commit/d5f8c9c))
- **overlay:** Support configurable arrows ([2606363](https://github.com/sewadahapp/selaras/commit/2606363))
- **overlay:** Expose arrow and positioning controls ([7a89248](https://github.com/sewadahapp/selaras/commit/7a89248))
- **directives:** Add v-mask input masking ([bf93ddc](https://github.com/sewadahapp/selaras/commit/bf93ddc))
- **docs:** Add brand override points and a favicon option ([78a1ac7](https://github.com/sewadahapp/selaras/commit/78a1ac7))
- **docs:** Place header navigation beside the brand ([cdf95ef](https://github.com/sewadahapp/selaras/commit/cdf95ef))
- **docs:** Add temporary logo ([18bf96f](https://github.com/sewadahapp/selaras/commit/18bf96f))
- **code-group:** Show icons in tabs ([be3f024](https://github.com/sewadahapp/selaras/commit/be3f024))
- **toast:** Add positioning and stack controls ([9ff6a45](https://github.com/sewadahapp/selaras/commit/9ff6a45))
- Add keyboard shortcuts to menu items ([748a869](https://github.com/sewadahapp/selaras/commit/748a869))
- **timeline:** Add timeline component ([92438fe](https://github.com/sewadahapp/selaras/commit/92438fe))
- **dropdown:** Add adaptive mobile mode ([6403583](https://github.com/sewadahapp/selaras/commit/6403583))
- **table:** Add row hover and click selection ([2dd2a7c](https://github.com/sewadahapp/selaras/commit/2dd2a7c))
- **table:** Make column sorting opt-in ([0cd56fb](https://github.com/sewadahapp/selaras/commit/0cd56fb))
- **table:** Move column filters to popovers ([12d2e88](https://github.com/sewadahapp/selaras/commit/12d2e88))
- **table:** Support hierarchical tree rows ([fee43bb](https://github.com/sewadahapp/selaras/commit/fee43bb))
- **docs:** Add app and navigation config ([9d71ef6](https://github.com/sewadahapp/selaras/commit/9d71ef6))
- Refine code tree viewer ([ef27831](https://github.com/sewadahapp/selaras/commit/ef27831))
- **docs:** Add Pelog and Slendro theme presets ([90dfe04](https://github.com/sewadahapp/selaras/commit/90dfe04))
- **docs:** Tint logo with active theme color ([102f525](https://github.com/sewadahapp/selaras/commit/102f525))
- **docs:** Add Degung theme preset ([9af1f54](https://github.com/sewadahapp/selaras/commit/9af1f54))

### 🩹 Fixes

- **docs:** Preserve full width rules and layer hmr ([94ec893](https://github.com/sewadahapp/selaras/commit/94ec893))
- **docs:** Keep centered header sticky ([0bf8504](https://github.com/sewadahapp/selaras/commit/0bf8504))
- **calendar:** Keep default grid compact ([4962470](https://github.com/sewadahapp/selaras/commit/4962470))
- **color-picker:** Align popover to trigger start ([28c39a3](https://github.com/sewadahapp/selaras/commit/28c39a3))
- **autocomplete:** Improve multiple selection behavior ([66c8a86](https://github.com/sewadahapp/selaras/commit/66c8a86))
- **directives:** Rewrite v-mask without a third-party dependency ([9d91636](https://github.com/sewadahapp/selaras/commit/9d91636))
- **color-picker:** Keep one trigger mounted and respect form state ([2f7bd82](https://github.com/sewadahapp/selaras/commit/2f7bd82))
- **date-picker:** Skip form submission while disabled ([9330b38](https://github.com/sewadahapp/selaras/commit/9330b38))
- **toast:** Skip toasts added during server render ([8995cb4](https://github.com/sewadahapp/selaras/commit/8995cb4))
- **autocomplete:** Select after home/end navigation ([12259f4](https://github.com/sewadahapp/selaras/commit/12259f4))
- **tabs:** Scroll a controlled tab into view once ([80aaeae](https://github.com/sewadahapp/selaras/commit/80aaeae))
- **calendar:** Key weekday headers by index ([94943d6](https://github.com/sewadahapp/selaras/commit/94943d6))
- **docs:** Hide the search shortcut hint on small screens ([ec811bd](https://github.com/sewadahapp/selaras/commit/ec811bd))
- **docs:** Show navigation menu flyouts ([9330c39](https://github.com/sewadahapp/selaras/commit/9330c39))
- **docs:** Theme native scrollbars ([5903f0f](https://github.com/sewadahapp/selaras/commit/5903f0f))
- **toast:** Make stacking the documented default ([0ae4f40](https://github.com/sewadahapp/selaras/commit/0ae4f40))
- **code-tree:** Ignore highlights for a file no longer selected ([40136c2](https://github.com/sewadahapp/selaras/commit/40136c2))
- **dropdown:** Keep disabled mobile link items inert ([c0a5c86](https://github.com/sewadahapp/selaras/commit/c0a5c86))
- **menus:** Keep shortcut hints inside item slots ([bcffe01](https://github.com/sewadahapp/selaras/commit/bcffe01))
- **hotkey:** Match shifted symbols and option chords ([b7a5acb](https://github.com/sewadahapp/selaras/commit/b7a5acb))
- **navigation-menu:** Bind item hotkeys page-wide like other menus ([5bbc6d5](https://github.com/sewadahapp/selaras/commit/5bbc6d5))
- **table:** Limit row hover to body rows ([16762ec](https://github.com/sewadahapp/selaras/commit/16762ec))
- **dropdown:** Keep adaptive trigger aria in sync after a resize ([15d1a59](https://github.com/sewadahapp/selaras/commit/15d1a59))
- **dropdown,timeline:** Route new layout classes through the theme and class prefix ([08c65d6](https://github.com/sewadahapp/selaras/commit/08c65d6))
- **code-tree:** Follow scoped light and dark themes for syntax colors ([a98c8fb](https://github.com/sewadahapp/selaras/commit/a98c8fb))
- **toast:** Layer toasts into a scaled stack with enter and exit motion ([9e0f922](https://github.com/sewadahapp/selaras/commit/9e0f922))
- **docs:** Enable default page navigation ([cf07fbb](https://github.com/sewadahapp/selaras/commit/cf07fbb))

### 📖 Documentation

- Rename blocks group to composites ([e14a727](https://github.com/sewadahapp/selaras/commit/e14a727))
- Clarify square button example ([349ea36](https://github.com/sewadahapp/selaras/commit/349ea36))
- Highlight theme source snippets ([de7519c](https://github.com/sewadahapp/selaras/commit/de7519c))
- **directives:** Drop plain Vue usage notes ([b6b514e](https://github.com/sewadahapp/selaras/commit/b6b514e))
- Add the selaras logo and favicon ([7bd2e9f](https://github.com/sewadahapp/selaras/commit/7bd2e9f))
- Add a landing page with a live theming demo ([3d456c7](https://github.com/sewadahapp/selaras/commit/3d456c7))
- **toast:** Add a live position example ([8b2cc7d](https://github.com/sewadahapp/selaras/commit/8b2cc7d))

### ✅ Tests

- **css:** Update prefixed stylesheet budget ([122133f](https://github.com/sewadahapp/selaras/commit/122133f))
- **compat:** Fix packed consumer checks ([7e9d501](https://github.com/sewadahapp/selaras/commit/7e9d501))
- **form-library:** Scope the date cell click to the picker ([4644ae6](https://github.com/sewadahapp/selaras/commit/4644ae6))
- **css:** Raise the prefixed stylesheet budget ([d501562](https://github.com/sewadahapp/selaras/commit/d501562))
- **compat:** Align packed CSS budgets ([cdced95](https://github.com/sewadahapp/selaras/commit/cdced95))
- **compat:** Allow unprefixed CSS size variance ([f55d537](https://github.com/sewadahapp/selaras/commit/f55d537))
- **docs:** Align packed consumer content schema ([818cce7](https://github.com/sewadahapp/selaras/commit/818cce7))
- Align packed checks with component defaults ([75c3eb9](https://github.com/sewadahapp/selaras/commit/75c3eb9))

### 🎨 Styles

- **docs:** Center header and footer content ([3ec7f9c](https://github.com/sewadahapp/selaras/commit/3ec7f9c))
- **docs:** Constrain header and footer shells ([723afe6](https://github.com/sewadahapp/selaras/commit/723afe6))
- **tabs:** Refine pill variant ([09b9ee6](https://github.com/sewadahapp/selaras/commit/09b9ee6))
- **docs:** Remove sidebar border ([864d33c](https://github.com/sewadahapp/selaras/commit/864d33c))
- **docs:** Enlarge the brand name and search button ([e49a97d](https://github.com/sewadahapp/selaras/commit/e49a97d))
- **callout:** Match alert surface ([0269454](https://github.com/sewadahapp/selaras/commit/0269454))
- **docs:** Refine dark modal scrim and docs header ([5cd1e22](https://github.com/sewadahapp/selaras/commit/5cd1e22))
- **toast:** Refine semantic toast styling ([dd879f6](https://github.com/sewadahapp/selaras/commit/dd879f6))
- Fix lint errors from recent changes ([9e7054c](https://github.com/sewadahapp/selaras/commit/9e7054c))

### 🤖 CI

- Use npm trusted publishing ([e5f3dd7](https://github.com/sewadahapp/selaras/commit/e5f3dd7))
- **docs:** Add standalone pages deployment ([f322dcb](https://github.com/sewadahapp/selaras/commit/f322dcb))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.3.0

[compare changes](https://github.com/sewadahapp/selaras/compare/v0.2.0...v0.3.0)

### 🚀 Enhancements

- **docs:** Add dedicated documentation consumer ([9d2e3bc](https://github.com/sewadahapp/selaras/commit/9d2e3bc))
- **docs:** Add zero-config layer defaults ([df8a789](https://github.com/sewadahapp/selaras/commit/df8a789))
- **docs:** Add typed site configuration ([3fa2a91](https://github.com/sewadahapp/selaras/commit/3fa2a91))
- **theme:** Recalibrate semantic color defaults ([0b09ba1](https://github.com/sewadahapp/selaras/commit/0b09ba1))
- **docs:** Add default documentation shell ([c6b9f7f](https://github.com/sewadahapp/selaras/commit/c6b9f7f))
- **docs:** Add local navigation search ([3e4726f](https://github.com/sewadahapp/selaras/commit/3e4726f))
- **docs:** Migrate documentation corpus ([35b8149](https://github.com/sewadahapp/selaras/commit/35b8149))
- **docs:** Bundle default template dependencies ([7814c54](https://github.com/sewadahapp/selaras/commit/7814c54))
- **docs:** Separate template and site typography ([609121c](https://github.com/sewadahapp/selaras/commit/609121c))
- **docs:** Add template preview ([199e518](https://github.com/sewadahapp/selaras/commit/199e518))
- **prose-pre:** Add file-type icons ([4130746](https://github.com/sewadahapp/selaras/commit/4130746))
- **module:** Stop force-bundling default icons in clientBundle ([d723b04](https://github.com/sewadahapp/selaras/commit/d723b04))
- **docs:** Render header links as navigation menu ([b21e448](https://github.com/sewadahapp/selaras/commit/b21e448))

### 🩹 Fixes

- **docs:** Use native content sqlite ([7ed7c59](https://github.com/sewadahapp/selaras/commit/7ed7c59))
- **docs:** Restore frontmatter page headers ([91022f0](https://github.com/sewadahapp/selaras/commit/91022f0))
- **docs:** Offset sticky navigation rails ([e1ccb61](https://github.com/sewadahapp/selaras/commit/e1ccb61))
- **docs:** Scope site navigation by section ([0ef5607](https://github.com/sewadahapp/selaras/commit/0ef5607))
- **docs:** Hide desktop links on mobile ([d7f3490](https://github.com/sewadahapp/selaras/commit/d7f3490))
- **docs:** Use shared color mode toggle ([182cfb8](https://github.com/sewadahapp/selaras/commit/182cfb8))
- **docs:** Use outlined search trigger ([f38f070](https://github.com/sewadahapp/selaras/commit/f38f070))
- **docs:** Load configured variable font weights ([00dad42](https://github.com/sewadahapp/selaras/commit/00dad42))
- **content-toc:** Center rail bends between headings ([bc9dfa6](https://github.com/sewadahapp/selaras/commit/bc9dfa6))
- **docs-layer:** Publish against the released package, not the workspace copy ([78a4629](https://github.com/sewadahapp/selaras/commit/78a4629))
- **docs:** Unblock fresh-checkout install and typecheck ([e0eef55](https://github.com/sewadahapp/selaras/commit/e0eef55))
- **docs:** Strip unresolvable mdc optimizeDeps entries ([edc9099](https://github.com/sewadahapp/selaras/commit/edc9099))
- **docs:** Move repository link to header action ([bb27520](https://github.com/sewadahapp/selaras/commit/bb27520))
- **release:** Pin packed core tarball via overrides in docs-layer consumer test ([c59bcd7](https://github.com/sewadahapp/selaras/commit/c59bcd7))

### 💅 Refactors

- **docs:** Use layer defaults ([5c5e625](https://github.com/sewadahapp/selaras/commit/5c5e625))

### 📖 Documentation

- **docs:** Add zero-config bootstrap guide ([ed6eae6](https://github.com/sewadahapp/selaras/commit/ed6eae6))
- **content:** Update migrated site references ([0773b0f](https://github.com/sewadahapp/selaras/commit/0773b0f))

### 🏡 Chore

- **repo:** Make docs the canonical site with independent docs-layer releases ([8cc2439](https://github.com/sewadahapp/selaras/commit/8cc2439))
- **release:** Allow per-package bump levels in one release run ([0161259](https://github.com/sewadahapp/selaras/commit/0161259))

### 🎨 Styles

- **docs:** Soften search trigger ([db431e9](https://github.com/sewadahapp/selaras/commit/db431e9))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.2.0

[compare changes](https://github.com/sewadahapp/selaras/compare/v0.1.1...v0.2.0)

### 🚀 Enhancements

- **theme:** Add semantic color registry foundation ([c641f8d](https://github.com/sewadahapp/selaras/commit/c641f8d))
- **theme:** Prototype semantic color role binding ([fefcd1a](https://github.com/sewadahapp/selaras/commit/fefcd1a))
- **theme:** Generate semantic role css bindings ([41559ed](https://github.com/sewadahapp/selaras/commit/41559ed))
- **theme:** Emit registered role css from nuxt ([75d26bb](https://github.com/sewadahapp/selaras/commit/75d26bb))
- **theme:** Consume generated role variables ([c06feae](https://github.com/sewadahapp/selaras/commit/c06feae))
- **theme:** Generate semantic role types ([cafc188](https://github.com/sewadahapp/selaras/commit/cafc188))
- **config:** Add typed selaras runtime namespace ([ab2aabc](https://github.com/sewadahapp/selaras/commit/ab2aabc))
- **theme:** Apply runtime color token overrides ([7536ee4](https://github.com/sewadahapp/selaras/commit/7536ee4))
- **theme:** Add explicit scoped token transport ([23e18f4](https://github.com/sewadahapp/selaras/commit/23e18f4))
- **theme:** Transport scope markers to portals ([99ae689](https://github.com/sewadahapp/selaras/commit/99ae689))
- **types:** Expose packed theme contracts ([439ea67](https://github.com/sewadahapp/selaras/commit/439ea67))
- **theme:** Add supported dtcg color adapter ([92e5e41](https://github.com/sewadahapp/selaras/commit/92e5e41))
- **theme:** Support inherited dtcg color types ([9595dea](https://github.com/sewadahapp/selaras/commit/9595dea))
- **theme:** Migrate chip color roles ([b0437af](https://github.com/sewadahapp/selaras/commit/b0437af))
- **theme:** Migrate toggle color roles ([e7ef16a](https://github.com/sewadahapp/selaras/commit/e7ef16a))
- **theme:** Migrate separator color roles ([17b9274](https://github.com/sewadahapp/selaras/commit/17b9274))
- **theme:** Migrate progress color roles ([69c5a0d](https://github.com/sewadahapp/selaras/commit/69c5a0d))
- **theme:** Migrate slider color roles ([b601242](https://github.com/sewadahapp/selaras/commit/b601242))
- **theme:** Migrate checkbox color roles ([c001a72](https://github.com/sewadahapp/selaras/commit/c001a72))
- **theme:** Migrate switch color roles ([b654b3f](https://github.com/sewadahapp/selaras/commit/b654b3f))
- **theme:** Migrate rating color roles ([b965ef4](https://github.com/sewadahapp/selaras/commit/b965ef4))
- **theme:** Migrate toggle group color roles ([99f7ded](https://github.com/sewadahapp/selaras/commit/99f7ded))
- **theme:** Migrate stepper color roles ([90070d0](https://github.com/sewadahapp/selaras/commit/90070d0))
- **theme:** Migrate avatar color roles ([5213e1b](https://github.com/sewadahapp/selaras/commit/5213e1b))
- **theme:** Migrate file upload color roles ([c0129b2](https://github.com/sewadahapp/selaras/commit/c0129b2))
- **theme:** Migrate input color roles ([e12927a](https://github.com/sewadahapp/selaras/commit/e12927a))
- **theme:** Migrate textarea color roles ([0994447](https://github.com/sewadahapp/selaras/commit/0994447))
- **theme:** Migrate input number color roles ([6e7a451](https://github.com/sewadahapp/selaras/commit/6e7a451))
- **theme:** Migrate pin input color roles ([9ae8ff2](https://github.com/sewadahapp/selaras/commit/9ae8ff2))
- **theme:** Migrate select color roles ([ec7bfb4](https://github.com/sewadahapp/selaras/commit/ec7bfb4))
- **theme:** Migrate pagination color roles ([815ffdb](https://github.com/sewadahapp/selaras/commit/815ffdb))
- **theme:** Migrate date picker color roles ([8f17759](https://github.com/sewadahapp/selaras/commit/8f17759))
- **theme:** Migrate alert color roles ([d1737c3](https://github.com/sewadahapp/selaras/commit/d1737c3))
- **theme:** Migrate toast color roles ([df844f5](https://github.com/sewadahapp/selaras/commit/df844f5))
- **theme:** Migrate icon color roles ([25b2472](https://github.com/sewadahapp/selaras/commit/25b2472))
- **theme:** Migrate color picker color roles ([e172594](https://github.com/sewadahapp/selaras/commit/e172594))
- **theme:** Migrate navigation menu color roles ([6500a54](https://github.com/sewadahapp/selaras/commit/6500a54))
- **theme:** Preserve scoped toast colors ([b8c956e](https://github.com/sewadahapp/selaras/commit/b8c956e))
- **table:** Add generic row contracts ([002991d](https://github.com/sewadahapp/selaras/commit/002991d))
- **theme:** Expose semantic color helper ([8b8befb](https://github.com/sewadahapp/selaras/commit/8b8befb))
- **theme:** ⚠️  Add role-specific CSS override inputs ([aea6eed](https://github.com/sewadahapp/selaras/commit/aea6eed))
- **theme:** ⚠️  Unify Button semantic color recipes ([7f18356](https://github.com/sewadahapp/selaras/commit/7f18356))
- **theme:** ⚠️  Migrate Badge to semantic recipes ([1ba456e](https://github.com/sewadahapp/selaras/commit/1ba456e))
- **theme:** ⚠️  Migrate RadioGroup to semantic recipes ([12e0f4c](https://github.com/sewadahapp/selaras/commit/12e0f4c))
- **theme:** ⚠️  Migrate Checkbox to semantic recipes ([b485cac](https://github.com/sewadahapp/selaras/commit/b485cac))
- **theme:** ⚠️  Migrate Switch to semantic recipes ([56ce32c](https://github.com/sewadahapp/selaras/commit/56ce32c))
- **theme:** ⚠️  Migrate Toggle to semantic recipes ([c2e02e6](https://github.com/sewadahapp/selaras/commit/c2e02e6))
- **theme:** ⚠️  Migrate ToggleGroup to semantic recipes ([b89ca59](https://github.com/sewadahapp/selaras/commit/b89ca59))
- **theme:** ⚠️  Migrate Chip to semantic recipes ([17be860](https://github.com/sewadahapp/selaras/commit/17be860))
- **theme:** ⚠️  Migrate Progress to semantic recipes ([cb86f2e](https://github.com/sewadahapp/selaras/commit/cb86f2e))
- **theme:** ⚠️  Migrate Stepper to semantic recipes ([a146660](https://github.com/sewadahapp/selaras/commit/a146660))
- **theme:** ⚠️  Migrate Alert to semantic recipes ([23bd16f](https://github.com/sewadahapp/selaras/commit/23bd16f))
- **theme:** ⚠️  Migrate Toast to semantic recipes ([6be3477](https://github.com/sewadahapp/selaras/commit/6be3477))
- **theme:** ⚠️  Migrate Input to semantic recipes ([fde7191](https://github.com/sewadahapp/selaras/commit/fde7191))
- **theme:** ⚠️  Migrate Textarea to semantic recipes ([6a02c8a](https://github.com/sewadahapp/selaras/commit/6a02c8a))
- **theme:** ⚠️  Migrate InputNumber to semantic recipes ([808efc7](https://github.com/sewadahapp/selaras/commit/808efc7))
- **theme:** ⚠️  Migrate Separator to semantic recipes ([3267cda](https://github.com/sewadahapp/selaras/commit/3267cda))
- **theme:** ⚠️  Migrate Rating to semantic recipes ([ff73657](https://github.com/sewadahapp/selaras/commit/ff73657))
- **theme:** ⚠️  Migrate Slider to semantic recipes ([4bcb7e9](https://github.com/sewadahapp/selaras/commit/4bcb7e9))
- **theme:** ⚠️  Migrate PinInput to semantic recipes ([a591fca](https://github.com/sewadahapp/selaras/commit/a591fca))
- **theme:** ⚠️  Migrate Avatar to semantic recipes ([03e01e1](https://github.com/sewadahapp/selaras/commit/03e01e1))
- **theme:** ⚠️  Migrate FileUpload to semantic recipes ([475a438](https://github.com/sewadahapp/selaras/commit/475a438))
- **theme:** ⚠️  Migrate Icon to semantic recipes ([105275b](https://github.com/sewadahapp/selaras/commit/105275b))
- **theme:** ⚠️  Migrate NavigationMenu to semantic recipes ([58821d8](https://github.com/sewadahapp/selaras/commit/58821d8))
- **theme:** ⚠️  Migrate ColorPicker to semantic recipes ([9c204d7](https://github.com/sewadahapp/selaras/commit/9c204d7))
- **theme:** ⚠️  Migrate Select and Autocomplete to semantic recipes ([2dc6709](https://github.com/sewadahapp/selaras/commit/2dc6709))
- **theme:** ⚠️  Migrate DatePicker to semantic recipes ([3208f62](https://github.com/sewadahapp/selaras/commit/3208f62))
- **theme:** ⚠️  Migrate Tabs to semantic recipes ([2174067](https://github.com/sewadahapp/selaras/commit/2174067))
- **theme:** ⚠️  Migrate Table to semantic recipes ([785cb76](https://github.com/sewadahapp/selaras/commit/785cb76))
- **theme:** ⚠️  Migrate SplitterResizeHandle to semantic recipes ([8db6be8](https://github.com/sewadahapp/selaras/commit/8db6be8))
- **theme:** ⚠️  Migrate Tree to semantic recipes ([3785ba2](https://github.com/sewadahapp/selaras/commit/3785ba2))
- **theme:** ⚠️  Migrate FileTree to semantic recipes ([6a95574](https://github.com/sewadahapp/selaras/commit/6a95574))
- **theme:** ⚠️  Migrate ContentNavigation to semantic recipes ([b772a9d](https://github.com/sewadahapp/selaras/commit/b772a9d))
- **theme:** ⚠️  Migrate ContentToc to semantic recipes ([3d45da0](https://github.com/sewadahapp/selaras/commit/3d45da0))
- **theme:** ⚠️  Migrate Breadcrumb to semantic recipes ([5e2ef15](https://github.com/sewadahapp/selaras/commit/5e2ef15))
- **theme:** ⚠️  Migrate ContentSurround to semantic recipes ([3e07910](https://github.com/sewadahapp/selaras/commit/3e07910))
- **theme:** ⚠️  Migrate ReadMore to semantic recipes ([695bc56](https://github.com/sewadahapp/selaras/commit/695bc56))
- **theme:** ⚠️  Migrate Accordion to semantic recipes ([ec6f53b](https://github.com/sewadahapp/selaras/commit/ec6f53b))
- **theme:** ⚠️  Migrate Collapsible to semantic recipes ([511fd27](https://github.com/sewadahapp/selaras/commit/511fd27))
- **theme:** ⚠️  Migrate Prose headings to semantic recipes ([6e9f6c0](https://github.com/sewadahapp/selaras/commit/6e9f6c0))
- **select:** ⚠️  Preserve primitive identities and support form reset ([fc0e7cd](https://github.com/sewadahapp/selaras/commit/fc0e7cd))
- **select:** ⚠️  Add native required validation ([770e1cf](https://github.com/sewadahapp/selaras/commit/770e1cf))
- **select:** Expose typed option helpers ([12dd786](https://github.com/sewadahapp/selaras/commit/12dd786))
- **select:** ⚠️  Standardize controlled open state ([3f889f3](https://github.com/sewadahapp/selaras/commit/3f889f3))
- **color-picker:** ⚠️  Standardize controlled open state ([c8f0e38](https://github.com/sewadahapp/selaras/commit/c8f0e38))
- **date-picker:** ⚠️  Standardize controlled open state ([58d58d8](https://github.com/sewadahapp/selaras/commit/58d58d8))
- **color-picker:** Support native form submission ([bdae0a8](https://github.com/sewadahapp/selaras/commit/bdae0a8))
- **forms:** Normalize date picker native submission ([226c76b](https://github.com/sewadahapp/selaras/commit/226c76b))
- **date-picker:** Support default value reset ([8a54673](https://github.com/sewadahapp/selaras/commit/8a54673))
- **dropdown:** ⚠️  Standardize controlled open state ([72bb75e](https://github.com/sewadahapp/selaras/commit/72bb75e))
- **alert-dialog:** ⚠️  Standardize controlled open state ([43cccf8](https://github.com/sewadahapp/selaras/commit/43cccf8))
- **select:** ⚠️  Infer model and slot types from options ([c53b043](https://github.com/sewadahapp/selaras/commit/c53b043))
- **autocomplete:** ⚠️  Infer suggestion and forced selection types ([f483114](https://github.com/sewadahapp/selaras/commit/f483114))
- **theme:** ⚠️  Type finite presentation configuration ([0e26a7f](https://github.com/sewadahapp/selaras/commit/0e26a7f))
- **theme:** ⚠️  Resolve functional tokens by scoped mode ([c2ce582](https://github.com/sewadahapp/selaras/commit/c2ce582))
- **theme:** Add resolved DTCG color converter ([43ed847](https://github.com/sewadahapp/selaras/commit/43ed847))
- **theme:** ⚠️  Generate owned default color foundations ([efc1015](https://github.com/sewadahapp/selaras/commit/efc1015))
- **theme:** Add accessible seed color helper ([6cc0aff](https://github.com/sewadahapp/selaras/commit/6cc0aff))
- **theme:** Type native control UI configuration ([de8dbd1](https://github.com/sewadahapp/selaras/commit/de8dbd1))
- **docs:** Add packaged documentation layer ([eb05d17](https://github.com/sewadahapp/selaras/commit/eb05d17))
- **theme:** ⚠️  Expose resolved semantic role colors ([9699f83](https://github.com/sewadahapp/selaras/commit/9699f83))
- **theme:** ⚠️  Unify public token reads ([6d0d62b](https://github.com/sewadahapp/selaras/commit/6d0d62b))
- **theme:** ⚠️  Add explicit structural stylesheet ([0028e2f](https://github.com/sewadahapp/selaras/commit/0028e2f))
- **theme:** Type dashboard recipe contracts ([698a593](https://github.com/sewadahapp/selaras/commit/698a593))

### 🩹 Fixes

- **components:** Enforce native button and input contracts ([ce60894](https://github.com/sewadahapp/selaras/commit/ce60894))
- **a11y:** Complete form field descriptions ([140b85a](https://github.com/sewadahapp/selaras/commit/140b85a))
- **overlay:** Honor controlled popover state ([8b0efb6](https://github.com/sewadahapp/selaras/commit/8b0efb6))
- **overlay:** Standardize controlled open state ([bf4bdb9](https://github.com/sewadahapp/selaras/commit/bf4bdb9))
- **theme:** Fall back unknown runtime roles ([6ea5691](https://github.com/sewadahapp/selaras/commit/6ea5691))
- **theme:** Validate required color recipe fields ([dd6d93e](https://github.com/sewadahapp/selaras/commit/dd6d93e))
- **theme:** Transport scope markers to more portals ([88a3c68](https://github.com/sewadahapp/selaras/commit/88a3c68))
- **theme:** Transport date picker portal scope ([d62289c](https://github.com/sewadahapp/selaras/commit/d62289c))
- **theme:** Inherit partial tokens across portals ([2d8358b](https://github.com/sewadahapp/selaras/commit/2d8358b))
- **module:** Scan published sources for prefixed CSS ([c1edbca](https://github.com/sewadahapp/selaras/commit/c1edbca))
- **theme:** Improve stock semantic color contrast ([cee2799](https://github.com/sewadahapp/selaras/commit/cee2799))
- **theme:** Derive omitted states from resolved colors ([a3b22c6](https://github.com/sewadahapp/selaras/commit/a3b22c6))
- **theme:** Use semantic fill for selected combobox chips ([b228e9f](https://github.com/sewadahapp/selaras/commit/b228e9f))
- **select:** Hold adaptive presentation while open ([6b8e5a0](https://github.com/sewadahapp/selaras/commit/6b8e5a0))
- **color-picker:** Hold adaptive presentation while open ([74ac016](https://github.com/sewadahapp/selaras/commit/74ac016))
- **date-picker:** Hold adaptive presentation while open ([4bb6f75](https://github.com/sewadahapp/selaras/commit/4bb6f75))
- **date-picker:** Preserve open state through root props ([2469497](https://github.com/sewadahapp/selaras/commit/2469497))
- **collapsible:** Preserve controlled open ownership ([bed7888](https://github.com/sewadahapp/selaras/commit/bed7888))
- **input-number:** Expose spinbutton semantics ([245d55e](https://github.com/sewadahapp/selaras/commit/245d55e))
- **pin-input:** Propagate validation metadata ([ebdbf84](https://github.com/sewadahapp/selaras/commit/ebdbf84))
- **input-number:** Forward native input attributes ([bebedb9](https://github.com/sewadahapp/selaras/commit/bebedb9))
- **pin-input:** Forward native segment attributes ([4b85451](https://github.com/sewadahapp/selaras/commit/4b85451))
- **autocomplete:** Forward native search attributes ([81fb285](https://github.com/sewadahapp/selaras/commit/81fb285))
- **file-upload:** Forward native input attributes ([f5c092d](https://github.com/sewadahapp/selaras/commit/f5c092d))
- **input-number:** Honor readonly interactions ([269d4ae](https://github.com/sewadahapp/selaras/commit/269d4ae))
- **date-picker:** Preserve controlled empty values ([a2b7b07](https://github.com/sewadahapp/selaras/commit/a2b7b07))
- **file-upload:** Preserve controlled ownership ([2795ad4](https://github.com/sewadahapp/selaras/commit/2795ad4))
- **select:** Route native trigger events ([3bf44d7](https://github.com/sewadahapp/selaras/commit/3bf44d7))
- **autocomplete:** Target actual input accessibility ([38d40b9](https://github.com/sewadahapp/selaras/commit/38d40b9))
- **input:** Target public classes on control ([dd18324](https://github.com/sewadahapp/selaras/commit/dd18324))
- **pin-input:** Expose labelled group semantics ([69e790c](https://github.com/sewadahapp/selaras/commit/69e790c))
- **file-upload:** Preserve native form semantics ([2e1eef4](https://github.com/sewadahapp/selaras/commit/2e1eef4))
- **forms:** Recognize template controlled model props ([3a790be](https://github.com/sewadahapp/selaras/commit/3a790be))
- **file-upload:** Synchronize native files and form reset ([db07848](https://github.com/sewadahapp/selaras/commit/db07848))
- **file-upload:** Focus labelled trigger on validation ([5604d0a](https://github.com/sewadahapp/selaras/commit/5604d0a))
- **date-picker:** Label segmented field groups ([c32d900](https://github.com/sewadahapp/selaras/commit/c32d900))
- **inputs:** Route accessible names to controls ([5b4313e](https://github.com/sewadahapp/selaras/commit/5b4313e))
- **autocomplete:** Include created strings in generic value types ([444a6af](https://github.com/sewadahapp/selaras/commit/444a6af))
- **autocomplete:** Guard composition and consumed Enter ([3a3feff](https://github.com/sewadahapp/selaras/commit/3a3feff))
- **select:** ⚠️  Normalize dynamic selection modes and reset ([4e741d2](https://github.com/sewadahapp/selaras/commit/4e741d2))
- **select:** ⚠️  Reject duplicate multiple model values ([4ccd7fd](https://github.com/sewadahapp/selaras/commit/4ccd7fd))
- **date-picker:** Normalize segmented field spacing for hydration ([d69baed](https://github.com/sewadahapp/selaras/commit/d69baed))
- **date-picker:** Adapt initially open mobile pickers ([e59fafc](https://github.com/sewadahapp/selaras/commit/e59fafc))
- **adaptive:** Support initially open mobile controls ([239d938](https://github.com/sewadahapp/selaras/commit/239d938))
- **theme:** Bind semantic roles consistently in controls ([97846a8](https://github.com/sewadahapp/selaras/commit/97846a8))
- **select:** Preserve modal focus ownership ([c700d05](https://github.com/sewadahapp/selaras/commit/c700d05))
- **autocomplete:** Preserve mobile input ownership ([85af205](https://github.com/sewadahapp/selaras/commit/85af205))
- **module:** ⚠️  Inherit consumer Tailwind breakpoints ([f348ef0](https://github.com/sewadahapp/selaras/commit/f348ef0))
- **theme:** ⚠️  Isolate managed scope and mode ownership ([8fa375b](https://github.com/sewadahapp/selaras/commit/8fa375b))
- **theme:** Propagate explicit mode through portals ([d94f946](https://github.com/sewadahapp/selaras/commit/d94f946))
- **theme:** Preserve registered roles in configuration types ([5bf0ad9](https://github.com/sewadahapp/selaras/commit/5bf0ad9))
- **theme:** Type overlay UI configuration ([92d525e](https://github.com/sewadahapp/selaras/commit/92d525e))
- **theme:** Expose shared select UI configuration ([15295e4](https://github.com/sewadahapp/selaras/commit/15295e4))
- **theme:** Pass custom roles to typed recipes ([b4fa268](https://github.com/sewadahapp/selaras/commit/b4fa268))
- **theme:** Preserve feedback role identity ([a101680](https://github.com/sewadahapp/selaras/commit/a101680))
- **theme:** Expose navigation menu UI recipe ([9cee431](https://github.com/sewadahapp/selaras/commit/9cee431))
- **theme:** Expose separator UI recipe ([a54b5af](https://github.com/sewadahapp/selaras/commit/a54b5af))
- **theme:** Expose shared icon UI recipe ([97d5d7d](https://github.com/sewadahapp/selaras/commit/97d5d7d))
- **theme:** Type disclosure navigation recipes ([00a8291](https://github.com/sewadahapp/selaras/commit/00a8291))
- **theme:** Type breadcrumb and pagination recipes ([8c80626](https://github.com/sewadahapp/selaras/commit/8c80626))
- **theme:** Type foundation layout recipes ([88c947d](https://github.com/sewadahapp/selaras/commit/88c947d))
- **theme:** Type composition layout recipes ([7a65c58](https://github.com/sewadahapp/selaras/commit/7a65c58))
- **theme:** Type content navigation recipes ([297781b](https://github.com/sewadahapp/selaras/commit/297781b))
- **theme:** Type content primitive recipes ([a98f0fc](https://github.com/sewadahapp/selaras/commit/a98f0fc))
- **theme:** Complete non-dashboard recipe registry ([a7a0b5d](https://github.com/sewadahapp/selaras/commit/a7a0b5d))
- **a11y:** Restore controlled disclosure behavior ([cea055d](https://github.com/sewadahapp/selaras/commit/cea055d))
- **theme:** Isolate programmatic overlay ownership ([e9afb03](https://github.com/sewadahapp/selaras/commit/e9afb03))
- **theme:** Enforce built-in semantic contrast ([64de74b](https://github.com/sewadahapp/selaras/commit/64de74b))
- **docs:** Exclude dashboard demo route from prerender ([766fcef](https://github.com/sewadahapp/selaras/commit/766fcef))
- **ci:** Materialize docs sqlite dependency ([f05a047](https://github.com/sewadahapp/selaras/commit/f05a047))
- **release:** Allow explicit stable version ([082274c](https://github.com/sewadahapp/selaras/commit/082274c))
- **ci:** Materialize release dependencies ([aa3d7da](https://github.com/sewadahapp/selaras/commit/aa3d7da))
- **docs:** Use native content sqlite ([9678091](https://github.com/sewadahapp/selaras/commit/9678091))
- **forms:** Neutralize inactive choice controls ([48c293d](https://github.com/sewadahapp/selaras/commit/48c293d))
- **forms:** Neutralize inactive switch ([13768ce](https://github.com/sewadahapp/selaras/commit/13768ce))
- **forms:** Neutralize inactive toggle group ([1a32d7d](https://github.com/sewadahapp/selaras/commit/1a32d7d))
- **forms:** Align default focus colors ([22eab40](https://github.com/sewadahapp/selaras/commit/22eab40))
- **date-picker:** Separate field focus from chrome ([9a569bb](https://github.com/sewadahapp/selaras/commit/9a569bb))
- **command-palette:** Align search focus frame ([a8616f4](https://github.com/sewadahapp/selaras/commit/a8616f4))
- **command-palette:** Localize search focus ([29396a5](https://github.com/sewadahapp/selaras/commit/29396a5))
- **docs:** Use functional search hover border ([abdbcae](https://github.com/sewadahapp/selaras/commit/abdbcae))
- **input:** Anchor trailing affordances to root ([a67e729](https://github.com/sewadahapp/selaras/commit/a67e729))
- **read-more:** Anchor collapsed fade to content ([8c2d4c3](https://github.com/sewadahapp/selaras/commit/8c2d4c3))
- **textarea:** Anchor trailing affordances to root ([5e91e4a](https://github.com/sewadahapp/selaras/commit/5e91e4a))
- **release:** Support current npm pack json ([64d6850](https://github.com/sewadahapp/selaras/commit/64d6850))
- **release:** Parse npm 12 pack output ([0cec068](https://github.com/sewadahapp/selaras/commit/0cec068))

### 💅 Refactors

- **theme:** ⚠️  Rename scoped props to defaults ([4810751](https://github.com/sewadahapp/selaras/commit/4810751))
- **theme:** ⚠️  Remove legacy semantic color bridges ([d0e4f81](https://github.com/sewadahapp/selaras/commit/d0e4f81))
- **forms:** Centralize native input attributes ([2faa6e4](https://github.com/sewadahapp/selaras/commit/2faa6e4))
- **select:** ⚠️  Keep erased item helpers internal ([a6a51c7](https://github.com/sewadahapp/selaras/commit/a6a51c7))
- **config:** ⚠️  Namespace runtime settings ([496cdb9](https://github.com/sewadahapp/selaras/commit/496cdb9))
- **overlays:** ⚠️  Hide renderer state ([6e8b2e7](https://github.com/sewadahapp/selaras/commit/6e8b2e7))
- **api:** ⚠️  Freeze public import surface ([0669a81](https://github.com/sewadahapp/selaras/commit/0669a81))
- **adaptive:** ⚠️  Rename mobile presentation opt-in ([75ed2aa](https://github.com/sewadahapp/selaras/commit/75ed2aa))

### 📖 Documentation

- Update install/import examples to @sewadah/selaras ([00a796c](https://github.com/sewadahapp/selaras/commit/00a796c))
- **prose:** Fix stale claim that theme.css auto-injects ([f1f7a95](https://github.com/sewadahapp/selaras/commit/f1f7a95))
- Track roadmap implementation progress ([51851d2](https://github.com/sewadahapp/selaras/commit/51851d2))
- Move progress tracker to notes ([1aa474c](https://github.com/sewadahapp/selaras/commit/1aa474c))
- **theme:** Clarify explicit theme contract ([bf41c2a](https://github.com/sewadahapp/selaras/commit/bf41c2a))
- Add 1.0 migration guide ([22fcc71](https://github.com/sewadahapp/selaras/commit/22fcc71))
- **release:** Summarize 1.0 migration ([5c00391](https://github.com/sewadahapp/selaras/commit/5c00391))
- **button:** Clarify text action chrome ([0420c5c](https://github.com/sewadahapp/selaras/commit/0420c5c))

### 🌊 Types

- **select:** Preserve primitive value contracts ([fa16dd1](https://github.com/sewadahapp/selaras/commit/fa16dd1))

### 🏡 Chore

- Enrich package.json metadata ([ad37c68](https://github.com/sewadahapp/selaras/commit/ad37c68))
- **compat:** ⚠️  Define supported compiler matrix ([17bbe41](https://github.com/sewadahapp/selaras/commit/17bbe41))

### ✅ Tests

- **theme:** Verify runtime token css in app ([caa0c04](https://github.com/sewadahapp/selaras/commit/caa0c04))
- **theme:** Cover semantic roles in prefix fixture ([d6bd99a](https://github.com/sewadahapp/selaras/commit/d6bd99a))
- **theme:** Verify nested scope isolation ([483d9e6](https://github.com/sewadahapp/selaras/commit/483d9e6))
- **theme:** Verify packed prefix role css ([794a1c9](https://github.com/sewadahapp/selaras/commit/794a1c9))
- **theme:** Verify disjoint prepared role registries ([5ec4df9](https://github.com/sewadahapp/selaras/commit/5ec4df9))
- **types:** Enforce semantic role unions ([c7659b6](https://github.com/sewadahapp/selaras/commit/c7659b6))
- **forms:** Verify packed native contracts ([3ee21bc](https://github.com/sewadahapp/selaras/commit/3ee21bc))
- **theme:** Cover invalid nuxt theme configuration ([0afc4eb](https://github.com/sewadahapp/selaras/commit/0afc4eb))
- **theme:** Cover css variable backed roles ([a25e21b](https://github.com/sewadahapp/selaras/commit/a25e21b))
- **theme:** Add chromium computed style coverage ([8937c93](https://github.com/sewadahapp/selaras/commit/8937c93))
- **theme:** Verify dark mode browser precedence ([0cfdd8d](https://github.com/sewadahapp/selaras/commit/0cfdd8d))
- **overlay:** Verify popover keyboard focus ([6b2d045](https://github.com/sewadahapp/selaras/commit/6b2d045))
- **theme:** Verify nested scope isolation ([4a6c992](https://github.com/sewadahapp/selaras/commit/4a6c992))
- **a11y:** Verify reduced motion browser behavior ([7c46bf0](https://github.com/sewadahapp/selaras/commit/7c46bf0))
- **a11y:** Verify rtl document direction ([0eab63a](https://github.com/sewadahapp/selaras/commit/0eab63a))
- **a11y:** Verify forced colors focus visibility ([6ef638a](https://github.com/sewadahapp/selaras/commit/6ef638a))
- **ssr:** Verify semantic role hydration ([c710982](https://github.com/sewadahapp/selaras/commit/c710982))
- **overlay:** Verify nested portal theme isolation ([4a999a5](https://github.com/sewadahapp/selaras/commit/4a999a5))
- **build:** Enforce packed css budget ([a5fac45](https://github.com/sewadahapp/selaras/commit/a5fac45))
- **types:** Smoke check table exports ([4127c0c](https://github.com/sewadahapp/selaras/commit/4127c0c))
- **theme:** Gate packed unknown role fallback ([09d711c](https://github.com/sewadahapp/selaras/commit/09d711c))
- **theme:** Audit stock semantic text contrast ([b47c38a](https://github.com/sewadahapp/selaras/commit/b47c38a))
- **select:** Verify grouped option labeling ([ff5986b](https://github.com/sewadahapp/selaras/commit/ff5986b))
- **forms:** Cover native picker reset in browser ([2911c4e](https://github.com/sewadahapp/selaras/commit/2911c4e))
- **modal:** Cover focus restoration on close ([4f20d40](https://github.com/sewadahapp/selaras/commit/4f20d40))
- **overlays:** Cover drawer focus restoration ([de918fb](https://github.com/sewadahapp/selaras/commit/de918fb))
- **modal:** Cover nested focus restoration ([ddcbca2](https://github.com/sewadahapp/selaras/commit/ddcbca2))
- **select:** Cover searchable input attributes ([d4d5d84](https://github.com/sewadahapp/selaras/commit/d4d5d84))
- **browser:** Cover file upload hydration ([2981dba](https://github.com/sewadahapp/selaras/commit/2981dba))
- **forms:** Verify vee-validate integration contracts ([ff822b1](https://github.com/sewadahapp/selaras/commit/ff822b1))
- **forms:** Cover date and number validation integration ([a0b6227](https://github.com/sewadahapp/selaras/commit/a0b6227))
- **forms:** Verify browser form-library integration ([36f3d3b](https://github.com/sewadahapp/selaras/commit/36f3d3b))
- **date-picker:** Cover range and time accessibility ([f771a60](https://github.com/sewadahapp/selaras/commit/f771a60))
- **date-picker:** Verify mobile modal presentation ([6bbbe2d](https://github.com/sewadahapp/selaras/commit/6bbbe2d))
- **date-picker:** Cover adaptive picker modes ([074c24f](https://github.com/sewadahapp/selaras/commit/074c24f))
- **compat:** Dogfood external form consumer ([06ddc19](https://github.com/sewadahapp/selaras/commit/06ddc19))
- **theme:** Cover structural theme browser contract ([fc967da](https://github.com/sewadahapp/selaras/commit/fc967da))

### 🎨 Styles

- **date-picker:** Order root attributes ([031baa2](https://github.com/sewadahapp/selaras/commit/031baa2))

### 🤖 CI

- **release:** Prepare the playground before generating docs ([b389ac1](https://github.com/sewadahapp/selaras/commit/b389ac1))
- **compat:** Verify supported node runtimes ([2b518e2](https://github.com/sewadahapp/selaras/commit/2b518e2))
- **compat:** Test supported tailwind range ([f2f6dd5](https://github.com/sewadahapp/selaras/commit/f2f6dd5))
- **release:** Verify packed browser candidate ([3a613bf](https://github.com/sewadahapp/selaras/commit/3a613bf))
- **docs:** Run static generation with bun runtime ([fe19eec](https://github.com/sewadahapp/selaras/commit/fe19eec))
- **release:** Add nonpublishing rehearsal ([f1e80eb](https://github.com/sewadahapp/selaras/commit/f1e80eb))

#### ⚠️ Breaking Changes

- **theme:** ⚠️  Add role-specific CSS override inputs ([aea6eed](https://github.com/sewadahapp/selaras/commit/aea6eed))
- **theme:** ⚠️  Unify Button semantic color recipes ([7f18356](https://github.com/sewadahapp/selaras/commit/7f18356))
- **theme:** ⚠️  Migrate Badge to semantic recipes ([1ba456e](https://github.com/sewadahapp/selaras/commit/1ba456e))
- **theme:** ⚠️  Migrate RadioGroup to semantic recipes ([12e0f4c](https://github.com/sewadahapp/selaras/commit/12e0f4c))
- **theme:** ⚠️  Migrate Checkbox to semantic recipes ([b485cac](https://github.com/sewadahapp/selaras/commit/b485cac))
- **theme:** ⚠️  Migrate Switch to semantic recipes ([56ce32c](https://github.com/sewadahapp/selaras/commit/56ce32c))
- **theme:** ⚠️  Migrate Toggle to semantic recipes ([c2e02e6](https://github.com/sewadahapp/selaras/commit/c2e02e6))
- **theme:** ⚠️  Migrate ToggleGroup to semantic recipes ([b89ca59](https://github.com/sewadahapp/selaras/commit/b89ca59))
- **theme:** ⚠️  Migrate Chip to semantic recipes ([17be860](https://github.com/sewadahapp/selaras/commit/17be860))
- **theme:** ⚠️  Migrate Progress to semantic recipes ([cb86f2e](https://github.com/sewadahapp/selaras/commit/cb86f2e))
- **theme:** ⚠️  Migrate Stepper to semantic recipes ([a146660](https://github.com/sewadahapp/selaras/commit/a146660))
- **theme:** ⚠️  Migrate Alert to semantic recipes ([23bd16f](https://github.com/sewadahapp/selaras/commit/23bd16f))
- **theme:** ⚠️  Migrate Toast to semantic recipes ([6be3477](https://github.com/sewadahapp/selaras/commit/6be3477))
- **theme:** ⚠️  Migrate Input to semantic recipes ([fde7191](https://github.com/sewadahapp/selaras/commit/fde7191))
- **theme:** ⚠️  Migrate Textarea to semantic recipes ([6a02c8a](https://github.com/sewadahapp/selaras/commit/6a02c8a))
- **theme:** ⚠️  Migrate InputNumber to semantic recipes ([808efc7](https://github.com/sewadahapp/selaras/commit/808efc7))
- **theme:** ⚠️  Migrate Separator to semantic recipes ([3267cda](https://github.com/sewadahapp/selaras/commit/3267cda))
- **theme:** ⚠️  Migrate Rating to semantic recipes ([ff73657](https://github.com/sewadahapp/selaras/commit/ff73657))
- **theme:** ⚠️  Migrate Slider to semantic recipes ([4bcb7e9](https://github.com/sewadahapp/selaras/commit/4bcb7e9))
- **theme:** ⚠️  Migrate PinInput to semantic recipes ([a591fca](https://github.com/sewadahapp/selaras/commit/a591fca))
- **theme:** ⚠️  Migrate Avatar to semantic recipes ([03e01e1](https://github.com/sewadahapp/selaras/commit/03e01e1))
- **theme:** ⚠️  Migrate FileUpload to semantic recipes ([475a438](https://github.com/sewadahapp/selaras/commit/475a438))
- **theme:** ⚠️  Migrate Icon to semantic recipes ([105275b](https://github.com/sewadahapp/selaras/commit/105275b))
- **theme:** ⚠️  Migrate NavigationMenu to semantic recipes ([58821d8](https://github.com/sewadahapp/selaras/commit/58821d8))
- **theme:** ⚠️  Migrate ColorPicker to semantic recipes ([9c204d7](https://github.com/sewadahapp/selaras/commit/9c204d7))
- **theme:** ⚠️  Migrate Select and Autocomplete to semantic recipes ([2dc6709](https://github.com/sewadahapp/selaras/commit/2dc6709))
- **theme:** ⚠️  Migrate DatePicker to semantic recipes ([3208f62](https://github.com/sewadahapp/selaras/commit/3208f62))
- **theme:** ⚠️  Migrate Tabs to semantic recipes ([2174067](https://github.com/sewadahapp/selaras/commit/2174067))
- **theme:** ⚠️  Migrate Table to semantic recipes ([785cb76](https://github.com/sewadahapp/selaras/commit/785cb76))
- **theme:** ⚠️  Migrate SplitterResizeHandle to semantic recipes ([8db6be8](https://github.com/sewadahapp/selaras/commit/8db6be8))
- **theme:** ⚠️  Migrate Tree to semantic recipes ([3785ba2](https://github.com/sewadahapp/selaras/commit/3785ba2))
- **theme:** ⚠️  Migrate FileTree to semantic recipes ([6a95574](https://github.com/sewadahapp/selaras/commit/6a95574))
- **theme:** ⚠️  Migrate ContentNavigation to semantic recipes ([b772a9d](https://github.com/sewadahapp/selaras/commit/b772a9d))
- **theme:** ⚠️  Migrate ContentToc to semantic recipes ([3d45da0](https://github.com/sewadahapp/selaras/commit/3d45da0))
- **theme:** ⚠️  Migrate Breadcrumb to semantic recipes ([5e2ef15](https://github.com/sewadahapp/selaras/commit/5e2ef15))
- **theme:** ⚠️  Migrate ContentSurround to semantic recipes ([3e07910](https://github.com/sewadahapp/selaras/commit/3e07910))
- **theme:** ⚠️  Migrate ReadMore to semantic recipes ([695bc56](https://github.com/sewadahapp/selaras/commit/695bc56))
- **theme:** ⚠️  Migrate Accordion to semantic recipes ([ec6f53b](https://github.com/sewadahapp/selaras/commit/ec6f53b))
- **theme:** ⚠️  Migrate Collapsible to semantic recipes ([511fd27](https://github.com/sewadahapp/selaras/commit/511fd27))
- **theme:** ⚠️  Migrate Prose headings to semantic recipes ([6e9f6c0](https://github.com/sewadahapp/selaras/commit/6e9f6c0))
- **select:** ⚠️  Preserve primitive identities and support form reset ([fc0e7cd](https://github.com/sewadahapp/selaras/commit/fc0e7cd))
- **select:** ⚠️  Add native required validation ([770e1cf](https://github.com/sewadahapp/selaras/commit/770e1cf))
- **select:** ⚠️  Standardize controlled open state ([3f889f3](https://github.com/sewadahapp/selaras/commit/3f889f3))
- **color-picker:** ⚠️  Standardize controlled open state ([c8f0e38](https://github.com/sewadahapp/selaras/commit/c8f0e38))
- **date-picker:** ⚠️  Standardize controlled open state ([58d58d8](https://github.com/sewadahapp/selaras/commit/58d58d8))
- **dropdown:** ⚠️  Standardize controlled open state ([72bb75e](https://github.com/sewadahapp/selaras/commit/72bb75e))
- **alert-dialog:** ⚠️  Standardize controlled open state ([43cccf8](https://github.com/sewadahapp/selaras/commit/43cccf8))
- **select:** ⚠️  Infer model and slot types from options ([c53b043](https://github.com/sewadahapp/selaras/commit/c53b043))
- **autocomplete:** ⚠️  Infer suggestion and forced selection types ([f483114](https://github.com/sewadahapp/selaras/commit/f483114))
- **theme:** ⚠️  Type finite presentation configuration ([0e26a7f](https://github.com/sewadahapp/selaras/commit/0e26a7f))
- **theme:** ⚠️  Resolve functional tokens by scoped mode ([c2ce582](https://github.com/sewadahapp/selaras/commit/c2ce582))
- **theme:** ⚠️  Generate owned default color foundations ([efc1015](https://github.com/sewadahapp/selaras/commit/efc1015))
- **theme:** ⚠️  Expose resolved semantic role colors ([9699f83](https://github.com/sewadahapp/selaras/commit/9699f83))
- **theme:** ⚠️  Unify public token reads ([6d0d62b](https://github.com/sewadahapp/selaras/commit/6d0d62b))
- **theme:** ⚠️  Add explicit structural stylesheet ([0028e2f](https://github.com/sewadahapp/selaras/commit/0028e2f))
- **select:** ⚠️  Normalize dynamic selection modes and reset ([4e741d2](https://github.com/sewadahapp/selaras/commit/4e741d2))
- **select:** ⚠️  Reject duplicate multiple model values ([4ccd7fd](https://github.com/sewadahapp/selaras/commit/4ccd7fd))
- **module:** ⚠️  Inherit consumer Tailwind breakpoints ([f348ef0](https://github.com/sewadahapp/selaras/commit/f348ef0))
- **theme:** ⚠️  Isolate managed scope and mode ownership ([8fa375b](https://github.com/sewadahapp/selaras/commit/8fa375b))
- **theme:** ⚠️  Rename scoped props to defaults ([4810751](https://github.com/sewadahapp/selaras/commit/4810751))
- **theme:** ⚠️  Remove legacy semantic color bridges ([d0e4f81](https://github.com/sewadahapp/selaras/commit/d0e4f81))
- **select:** ⚠️  Keep erased item helpers internal ([a6a51c7](https://github.com/sewadahapp/selaras/commit/a6a51c7))
- **config:** ⚠️  Namespace runtime settings ([496cdb9](https://github.com/sewadahapp/selaras/commit/496cdb9))
- **overlays:** ⚠️  Hide renderer state ([6e8b2e7](https://github.com/sewadahapp/selaras/commit/6e8b2e7))
- **api:** ⚠️  Freeze public import surface ([0669a81](https://github.com/sewadahapp/selaras/commit/0669a81))
- **adaptive:** ⚠️  Rename mobile presentation opt-in ([75ed2aa](https://github.com/sewadahapp/selaras/commit/75ed2aa))
- **compat:** ⚠️  Define supported compiler matrix ([17bbe41](https://github.com/sewadahapp/selaras/commit/17bbe41))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

## v0.1.1


### 🚀 Enhancements

- **module:** Wire tailwind v4, icon module and component auto-import ([d59e3fa](https://github.com/sewadahapp/selaras/commit/d59e3fa))
- **button:** Add SButton component ([1d61431](https://github.com/sewadahapp/selaras/commit/1d61431))
- **input:** Add SInput component ([fb08a46](https://github.com/sewadahapp/selaras/commit/fb08a46))
- **tooltip:** Add STooltip component ([b795799](https://github.com/sewadahapp/selaras/commit/b795799))
- **tabs:** Add STabs component ([178e9b8](https://github.com/sewadahapp/selaras/commit/178e9b8))
- **dropdown:** Add SDropdown component ([236f128](https://github.com/sewadahapp/selaras/commit/236f128))
- **modal:** Add SModal component ([5818bab](https://github.com/sewadahapp/selaras/commit/5818bab))
- **toast:** Add SToaster component and useToast composable ([c6ad91c](https://github.com/sewadahapp/selaras/commit/c6ad91c))
- **select:** Add SSelect component ([16e60ef](https://github.com/sewadahapp/selaras/commit/16e60ef))
- **docs:** Scaffold nuxt content docs shell in playground ([7b15cf6](https://github.com/sewadahapp/selaras/commit/7b15cf6))
- **theme:** Add secondary/success/info/warning color tokens ([f1afc32](https://github.com/sewadahapp/selaras/commit/f1afc32))
- **theme:** Convert palette to oklch, use 500 as each role's main shade ([2b069fa](https://github.com/sewadahapp/selaras/commit/2b069fa))
- **input:** Match Moon's in-place border on hover/focus ([a7f19f9](https://github.com/sewadahapp/selaras/commit/a7f19f9))
- **select:** Match the same in-place border hover/focus as input ([df34293](https://github.com/sewadahapp/selaras/commit/df34293))
- **checkbox:** Add SCheckbox component ([e39e466](https://github.com/sewadahapp/selaras/commit/e39e466))
- **radio-group:** Add SRadioGroup component ([9ff44f8](https://github.com/sewadahapp/selaras/commit/9ff44f8))
- **switch:** Add SSwitch component ([7c43552](https://github.com/sewadahapp/selaras/commit/7c43552))
- **textarea:** Add STextarea component matching input's interaction pattern ([dff643b](https://github.com/sewadahapp/selaras/commit/dff643b))
- **theme:** Reduce default radius from 10px to 8px ([0ed9786](https://github.com/sewadahapp/selaras/commit/0ed9786))
- **select:** Rebuild on Combobox with shared composable ([b09bb25](https://github.com/sewadahapp/selaras/commit/b09bb25))
- **autocomplete:** Add SAutocomplete, sharing Select's implementation ([24149f7](https://github.com/sewadahapp/selaras/commit/24149f7))
- **form-field:** Add SFormField, wire id/name/invalid into form controls ([9eecd33](https://github.com/sewadahapp/selaras/commit/9eecd33))
- **table:** Add STable component with SColumn/SColumnGroup ([f764360](https://github.com/sewadahapp/selaras/commit/f764360))
- **kit:** Add Badge, Container, ScrollArea, PageAside, Accordion, ContentNavigation, ContentToc, PageHeader ([d016455](https://github.com/sewadahapp/selaras/commit/d016455))
- **prose:** Add Prose typography component set ([e83541a](https://github.com/sewadahapp/selaras/commit/e83541a))
- **code-group:** Add CodeGroup component for tabbed code blocks ([942ffe0](https://github.com/sewadahapp/selaras/commit/942ffe0))
- **header:** Add Header and ColorModeToggle components ([03c41bf](https://github.com/sewadahapp/selaras/commit/03c41bf))
- **content-navigation:** Expand all groups by default ([af91356](https://github.com/sewadahapp/selaras/commit/af91356))
- **theme:** Re-anchor color palette on real reference design tokens ([cc5aa1b](https://github.com/sewadahapp/selaras/commit/cc5aa1b))
- **select:** Add clearable prop and a custom group-header slot ([f3559cb](https://github.com/sewadahapp/selaras/commit/f3559cb))
- **autocomplete:** Add an opt-in dropdown button ([58b4d1d](https://github.com/sewadahapp/selaras/commit/58b4d1d))
- **autocomplete:** Add clearable and an opt-in forceSelection ([ebab065](https://github.com/sewadahapp/selaras/commit/ebab065))
- **playground:** Give the docs site a real visual identity ([3d51488](https://github.com/sewadahapp/selaras/commit/3d51488))
- **button:** Add loading, raised, and a ButtonGroup component ([dee9af0](https://github.com/sewadahapp/selaras/commit/dee9af0))
- **icon:** Add SIcon, a themed wrapper around Nuxt Icon ([0c0a111](https://github.com/sewadahapp/selaras/commit/0c0a111))
- **input:** Add a clearable prop ([e40c7c5](https://github.com/sewadahapp/selaras/commit/e40c7c5))
- **table:** Add row expansion, column visibility, virtual scroll, and pinned columns ([246ed9c](https://github.com/sewadahapp/selaras/commit/246ed9c))
- **button:** Auto-square icon-only buttons; circular dismiss glyphs ([01b5e91](https://github.com/sewadahapp/selaras/commit/01b5e91))
- **select,autocomplete:** Real per-chip keyboard navigation in chip mode ([2d84cbe](https://github.com/sewadahapp/selaras/commit/2d84cbe))
- **input,select,autocomplete:** Add icon override slots; fix nested-button SSR corruption ([c9dad34](https://github.com/sewadahapp/selaras/commit/c9dad34))
- **chip:** Add SChip, a removable tag matching Badge's color/variant system ([633c825](https://github.com/sewadahapp/selaras/commit/633c825))
- **badge:** Add icon/trailingIcon, matching Chip's leading-icon support ([da23429](https://github.com/sewadahapp/selaras/commit/da23429))
- **badge,chip:** Swap shapes back, add Badge status-dot and icon-only circle ([7abc76c](https://github.com/sewadahapp/selaras/commit/7abc76c))
- **theme:** Rework color tokens for a brighter, more accessible palette ([0aa42a6](https://github.com/sewadahapp/selaras/commit/0aa42a6))
- **chip:** Add remove slot to swap the whole control, use it in Autocomplete ([4a00182](https://github.com/sewadahapp/selaras/commit/4a00182))
- **content-toc:** Bounce marker to the active heading ([427e60e](https://github.com/sewadahapp/selaras/commit/427e60e))
- **content-toc:** Replace bounce marker with a full zigzag rail ([b8c9ad0](https://github.com/sewadahapp/selaras/commit/b8c9ad0))
- **icons:** Switch default icon set to Phosphor, make it globally overridable ([42bdb68](https://github.com/sewadahapp/selaras/commit/42bdb68))
- **radio-group:** Add a radial halo effect on hover/focus ([e2379f7](https://github.com/sewadahapp/selaras/commit/e2379f7))
- **radio-group:** Animate the indicator dot growing in/out on selection ([3276843](https://github.com/sewadahapp/selaras/commit/3276843))
- **radio-group:** Add size/orientation/card variants, string items, label slot ([c80450f](https://github.com/sewadahapp/selaras/commit/c80450f))
- **radio-group:** Add a description field to items ([07fc3e8](https://github.com/sewadahapp/selaras/commit/07fc3e8))
- **checkbox:** Add the same hover/focus halo as RadioGroup ([8640064](https://github.com/sewadahapp/selaras/commit/8640064))
- **checkbox:** Animate the check/indeterminate glyph drawing in ([f07efbe](https://github.com/sewadahapp/selaras/commit/f07efbe))
- **switch:** Add the same hover/focus halo as RadioGroup/Checkbox ([f67b014](https://github.com/sewadahapp/selaras/commit/f67b014))
- **ripple:** Add a reusable v-ripple directive, wire it into Button ([36f8875](https://github.com/sewadahapp/selaras/commit/36f8875))
- **ripple:** Add real directive auto-import via addImports' vueDirective meta ([3b40da4](https://github.com/sewadahapp/selaras/commit/3b40da4))
- **i18n:** Add a translatable message registry, route hardcoded text through it ([ea67b5c](https://github.com/sewadahapp/selaras/commit/ea67b5c))
- **app:** Add RTL support via Reka UI's ConfigProvider ([f317c0f](https://github.com/sewadahapp/selaras/commit/f317c0f))
- **pagination:** Add Pagination component ([0bb3e39](https://github.com/sewadahapp/selaras/commit/0bb3e39))
- **date-picker:** Add DatePicker component ([44e20d5](https://github.com/sewadahapp/selaras/commit/44e20d5))
- **date-picker:** Add a plain-button trigger mode and format prop ([02c5b01](https://github.com/sewadahapp/selaras/commit/02c5b01))
- **date-picker:** Add range selection ([d525636](https://github.com/sewadahapp/selaras/commit/d525636))
- **date-picker:** Add month/year view drill-down ([06641a6](https://github.com/sewadahapp/selaras/commit/06641a6))
- **date-picker:** Add month/year value granularity ([e7cc134](https://github.com/sewadahapp/selaras/commit/e7cc134))
- **input-number:** Add numeric stepper input component ([42b61c4](https://github.com/sewadahapp/selaras/commit/42b61c4))
- **input-number:** Add vertical orientation ([065c264](https://github.com/sewadahapp/selaras/commit/065c264))
- **date-picker:** Add date-time selection ([5f8fb8b](https://github.com/sewadahapp/selaras/commit/5f8fb8b))
- **date-picker:** Add hourCycle prop, make the hour stepper agree with the typed field ([f1a8209](https://github.com/sewadahapp/selaras/commit/f1a8209))
- **date-picker:** Add time-only mode ([40636c0](https://github.com/sewadahapp/selaras/commit/40636c0))
- **button:** Add square prop and text variant ([da93932](https://github.com/sewadahapp/selaras/commit/da93932))
- **date-picker:** Add day, clear-icon, trigger-icon, and footer slots ([e178cb8](https://github.com/sewadahapp/selaras/commit/e178cb8))
- **button:** Add a trailing-icon slot ([535c971](https://github.com/sewadahapp/selaras/commit/535c971))
- **date-picker:** Extend trigger-icon to button-mode's trigger too ([3acbaac](https://github.com/sewadahapp/selaras/commit/3acbaac))
- **table:** Add header and footer slots to SColumn/SColumnGroup ([cb2cf91](https://github.com/sewadahapp/selaras/commit/cb2cf91))
- **accordion:** Add label and chevron-icon slots ([3a208bd](https://github.com/sewadahapp/selaras/commit/3a208bd))
- **tabs:** Add label slot, icons, pill variant, and a sliding indicator ([a975b9b](https://github.com/sewadahapp/selaras/commit/a975b9b))
- **accordion:** Add size and disabled props, complete the docs ([aa20981](https://github.com/sewadahapp/selaras/commit/aa20981))
- **dropdown:** Add item content slot and destructive items, complete docs ([33d9655](https://github.com/sewadahapp/selaras/commit/33d9655))
- **toast:** Add color and icon support, complete the docs ([74bbc6c](https://github.com/sewadahapp/selaras/commit/74bbc6c))
- **textarea:** Reach parity with Input, add autoresize, complete docs ([d479aaf](https://github.com/sewadahapp/selaras/commit/d479aaf))
- **content-navigation:** Add link content slot and per-item icons ([81ea78e](https://github.com/sewadahapp/selaras/commit/81ea78e))
- **content-toc:** Add link content slot and aria-current ([405f554](https://github.com/sewadahapp/selaras/commit/405f554))
- **badge:** Add icon and trailing-icon slots for parity with Button/Input ([79f7504](https://github.com/sewadahapp/selaras/commit/79f7504))
- **modal:** Add fullscreen, dismissible, and close props ([91a863c](https://github.com/sewadahapp/selaras/commit/91a863c))
- **tooltip:** Add kbds, arrow toggle, and disabled props ([f8d6dd4](https://github.com/sewadahapp/selaras/commit/f8d6dd4))
- **pagination:** Add link rendering, showControls, and color/variant ([63d9022](https://github.com/sewadahapp/selaras/commit/63d9022))
- **switch:** Add size, color, loading, checked/unchecked icons, description ([547f385](https://github.com/sewadahapp/selaras/commit/547f385))
- **checkbox:** Add size, color, description, required, card variant ([9031884](https://github.com/sewadahapp/selaras/commit/9031884))
- **radio-group:** Add color prop ([0a152d1](https://github.com/sewadahapp/selaras/commit/0a152d1))
- **form-field:** Add description prop ([5c5f435](https://github.com/sewadahapp/selaras/commit/5c5f435))
- **table:** Add row-click/contextmenu events, per-row styling, manual mode ([15b3ae3](https://github.com/sewadahapp/selaras/commit/15b3ae3))
- **date-picker:** Add readonly, preventDeselect, custom month/year disabling ([258b35f](https://github.com/sewadahapp/selaras/commit/258b35f))
- **date-picker:** Add color and activeColor props ([5ce0b14](https://github.com/sewadahapp/selaras/commit/5ce0b14))
- **input,textarea,select,input-number:** Add color prop ([0d59b94](https://github.com/sewadahapp/selaras/commit/0d59b94))
- **form-field:** Add size-scaled text and an orientation prop ([9e15c7d](https://github.com/sewadahapp/selaras/commit/9e15c7d))
- **icons:** Swap default icon set from Phosphor to Hugeicons ([175bcc8](https://github.com/sewadahapp/selaras/commit/175bcc8))
- **avatar:** Add SAvatar component ([3caeb32](https://github.com/sewadahapp/selaras/commit/3caeb32))
- **button-group:** Add orientation prop for vertical stacking ([15eb13d](https://github.com/sewadahapp/selaras/commit/15eb13d))
- **avatar-group:** Add SAvatarGroup component with max and size propagation ([c8aa180](https://github.com/sewadahapp/selaras/commit/c8aa180))
- **modal:** Add content slot, maximizable toggle, modal/overlay/transition props ([4e07310](https://github.com/sewadahapp/selaras/commit/4e07310))
- **modal:** Add useModal() for opening dialogs programmatically ([cb5f3eb](https://github.com/sewadahapp/selaras/commit/cb5f3eb))
- **slideover:** Add SSlideover component ([33a59d4](https://github.com/sewadahapp/selaras/commit/33a59d4))
- **navigation-menu:** Add SNavigationMenu component ([818d8b3](https://github.com/sewadahapp/selaras/commit/818d8b3))
- **navigation-menu:** Full-width dropdown, richer example, fix vertical ([1245fb5](https://github.com/sewadahapp/selaras/commit/1245fb5))
- **slideover:** Add useSlideover() for opening panels programmatically ([f391516](https://github.com/sewadahapp/selaras/commit/f391516))
- **popover:** Add SPopover component ([c0b8227](https://github.com/sewadahapp/selaras/commit/c0b8227))
- **dropdown,select,autocomplete:** Add arrow prop, matching Popover ([c094527](https://github.com/sewadahapp/selaras/commit/c094527))
- **date-picker:** Add arrow prop, matching Popover ([dde4f2a](https://github.com/sewadahapp/selaras/commit/dde4f2a))
- **types:** ⚠️  Export named Props/Emits/Slots interfaces for every component ([f1f0688](https://github.com/sewadahapp/selaras/commit/f1f0688))
- **types:** Expose a selaras/types barrel re-exporting every component ([575c2d5](https://github.com/sewadahapp/selaras/commit/575c2d5))
- **docs:** Add Overview and Utilities doc sections with a dropdown nav ([6a14a98](https://github.com/sewadahapp/selaras/commit/6a14a98))
- **card:** Add a Card component ([ad48954](https://github.com/sewadahapp/selaras/commit/ad48954))
- **input-group:** Add an InputGroup component ([f147570](https://github.com/sewadahapp/selaras/commit/f147570))
- **accordion:** Add a pill variant and chevron customization ([49be43c](https://github.com/sewadahapp/selaras/commit/49be43c))
- **card:** Add a subtle variant ([f26d15f](https://github.com/sewadahapp/selaras/commit/f26d15f))
- **drawer:** Add a Drawer component on Reka UI's native Drawer primitive ([f9ee66c](https://github.com/sewadahapp/selaras/commit/f9ee66c))
- **slider:** Add a Slider component on Reka UI's Slider primitive ([a1a118d](https://github.com/sewadahapp/selaras/commit/a1a118d))
- **slider:** Add thumbVariant, start/end slots, tooltip, and controls ([b17e3b0](https://github.com/sewadahapp/selaras/commit/b17e3b0))
- **skeleton:** Add a Skeleton component ([3b6be0b](https://github.com/sewadahapp/selaras/commit/3b6be0b))
- **stepper:** Add a Stepper component ([cc95ef4](https://github.com/sewadahapp/selaras/commit/cc95ef4))
- **rating:** Add a Rating component ([c47f3f7](https://github.com/sewadahapp/selaras/commit/c47f3f7))
- **pin-input:** Add a PinInput component ([ad87997](https://github.com/sewadahapp/selaras/commit/ad87997))
- **file-upload:** Add a FileUpload component ([9882ac3](https://github.com/sewadahapp/selaras/commit/9882ac3))
- **separator:** Add a Separator component ([240f74c](https://github.com/sewadahapp/selaras/commit/240f74c))
- **alert:** Add an Alert component ([f6fc851](https://github.com/sewadahapp/selaras/commit/f6fc851))
- **breadcrumb:** Add a Breadcrumb component ([58c2040](https://github.com/sewadahapp/selaras/commit/58c2040))
- **breadcrumb:** Add maxItems collapsing and per-item label truncation ([8a7cbd7](https://github.com/sewadahapp/selaras/commit/8a7cbd7))
- **collapsible:** Add a Collapsible component ([fb55c25](https://github.com/sewadahapp/selaras/commit/fb55c25))
- **collapsible:** Add a direction prop ([3407e38](https://github.com/sewadahapp/selaras/commit/3407e38))
- **toggle:** Add Toggle and ToggleGroup components ([3e618b7](https://github.com/sewadahapp/selaras/commit/3e618b7))
- **context-menu:** Add a ContextMenu component ([0c0cc45](https://github.com/sewadahapp/selaras/commit/0c0cc45))
- **kbd:** Add a Kbd component ([17aa154](https://github.com/sewadahapp/selaras/commit/17aa154))
- **progress:** Add a Progress component ([8829bf9](https://github.com/sewadahapp/selaras/commit/8829bf9))
- **command-palette:** Add a CommandPalette component ([0a7fecc](https://github.com/sewadahapp/selaras/commit/0a7fecc))
- **prose:** Replace 16 pure-wrapper Prose components with a CSS class ([45369d3](https://github.com/sewadahapp/selaras/commit/45369d3))
- **docs:** ⚠️  Add a /blocks section and generalize the docs catch-all route ([0a24f0b](https://github.com/sewadahapp/selaras/commit/0a24f0b))
- **docs:** Wire up ⌘K search and prev/next page links ([10a5da6](https://github.com/sewadahapp/selaras/commit/10a5da6))
- **callout:** Add a note/tip/warning/danger admonition component ([6b0bdd9](https://github.com/sewadahapp/selaras/commit/6b0bdd9))
- Add CardGroup, CodeButton, and ReadMore components ([c6b5b3c](https://github.com/sewadahapp/selaras/commit/c6b5b3c))
- Add FileTree and CodeTree components ([fd5faac](https://github.com/sewadahapp/selaras/commit/fd5faac))
- Add a Splitter component family ([0af43e5](https://github.com/sewadahapp/selaras/commit/0af43e5))
- Add the dashboard shell component family ([b723f19](https://github.com/sewadahapp/selaras/commit/b723f19))
- **navigation-menu:** Add collapsed icon-rail mode ([4f4fbc9](https://github.com/sewadahapp/selaras/commit/4f4fbc9))
- **dashboard:** Extract DashboardSidebarToggle and fix sidebar polish issues ([48271be](https://github.com/sewadahapp/selaras/commit/48271be))
- **navigation-menu:** Rework vertical nesting and add collapsed flyouts ([f426e77](https://github.com/sewadahapp/selaras/commit/f426e77))
- **select,autocomplete,date-picker:** Add opt-in mobile modal presentation ([da93e95](https://github.com/sewadahapp/selaras/commit/da93e95))
- Add ColorPicker component ([a071170](https://github.com/sewadahapp/selaras/commit/a071170))
- **color-picker:** Add mobileModal support ([fdaaf5e](https://github.com/sewadahapp/selaras/commit/fdaaf5e))
- Add Tree component ([3ae9a27](https://github.com/sewadahapp/selaras/commit/3ae9a27))
- **theme:** Redesign the color palette and give neutral its own token set ([2fb2b8a](https://github.com/sewadahapp/selaras/commit/2fb2b8a))
- **navigation-menu,content-navigation:** Tree-connector rail for nested groups ([f442ec6](https://github.com/sewadahapp/selaras/commit/f442ec6))
- **file-tree:** Add the tree-connector rail to nested rows ([50f9f94](https://github.com/sewadahapp/selaras/commit/50f9f94))
- **docs:** Make the docs site mobile-friendly ([6ee18bf](https://github.com/sewadahapp/selaras/commit/6ee18bf))
- **module:** ⚠️  Stop auto-injecting theme.css, support bare `@import "selaras"` ([4c2d9e7](https://github.com/sewadahapp/selaras/commit/4c2d9e7))
- **module:** ⚠️  Make tailwindcss a peer dependency ([95a7180](https://github.com/sewadahapp/selaras/commit/95a7180))
- **module:** Support Tailwind's class-prefix feature ([bace241](https://github.com/sewadahapp/selaras/commit/bace241))
- **theme:** Make radius a single overridable base value ([c76cad1](https://github.com/sewadahapp/selaras/commit/c76cad1))
- **locale:** Add global locale default and fix cross-component i18n gaps ([9545329](https://github.com/sewadahapp/selaras/commit/9545329))
- Add STheme for subtree-scoped theme overrides ([54daacd](https://github.com/sewadahapp/selaras/commit/54daacd))
- Add a manually-triggered npm release workflow ([357f5a8](https://github.com/sewadahapp/selaras/commit/357f5a8))
- **release:** Generate the docs site and deploy it to GitHub Pages ([a3fa47e](https://github.com/sewadahapp/selaras/commit/a3fa47e))
- **alert-dialog:** Add SAlertDialog component ([7059e0e](https://github.com/sewadahapp/selaras/commit/7059e0e))
- **docs:** Add ThemeSource, a live theme-file viewer for every component page ([33465bf](https://github.com/sewadahapp/selaras/commit/33465bf))

### 🩹 Fixes

- **theme:** Scan runtime components for tailwind classes ([fcba184](https://github.com/sewadahapp/selaras/commit/fcba184))
- **theme:** Correct OKLab conversion matrix, all primitives regenerated ([ca03d03](https://github.com/sewadahapp/selaras/commit/ca03d03))
- **modal:** Avoid useSlots() to prevent an MDC SSR crash ([de6c0f1](https://github.com/sewadahapp/selaras/commit/de6c0f1))
- **toast:** Split SApp/SToast so the toast provider survives production SSR ([297267e](https://github.com/sewadahapp/selaras/commit/297267e))
- **playground:** Wrap live component demos in ClientOnly ([6cb39ce](https://github.com/sewadahapp/selaras/commit/6cb39ce))
- **module:** Use moduleDependencies instead of deprecated installModule ([c7df8a4](https://github.com/sewadahapp/selaras/commit/c7df8a4))
- **select:** Anchor the popover under the trigger instead of page bottom ([4564a31](https://github.com/sewadahapp/selaras/commit/4564a31))
- **select:** Stop echoing the raw selected value into the search field ([1a421f3](https://github.com/sewadahapp/selaras/commit/1a421f3))
- **select:** Clicking the "+N more" badge now opens the popover ([8260b07](https://github.com/sewadahapp/selaras/commit/8260b07))
- **ui:** Make Select fill its container by default, fix a systemic class cascade-fight ([64c9482](https://github.com/sewadahapp/selaras/commit/64c9482))
- **prose:** Restore Shiki syntax-highlighting colors in ProsePre ([65a5fd0](https://github.com/sewadahapp/selaras/commit/65a5fd0))
- **ui:** Make resolveSlot/useRootProps generic over the real slot fn type ([a0446d3](https://github.com/sewadahapp/selaras/commit/a0446d3))
- **code-group:** Clone captured slot vnodes before re-rendering them ([50cbcd4](https://github.com/sewadahapp/selaras/commit/50cbcd4))
- **tabs:** Support an uncontrolled defaultValue like Accordion does ([8dc74b7](https://github.com/sewadahapp/selaras/commit/8dc74b7))
- **autocomplete:** Stop Enter from clobbering a same-keystroke selection ([6bfe819](https://github.com/sewadahapp/selaras/commit/6bfe819))
- **playground:** Keep mono strictly for code, not headings ([b9c6921](https://github.com/sewadahapp/selaras/commit/b9c6921))
- **button,select:** Add :active press states and aria-busy for loading ([ab5aed3](https://github.com/sewadahapp/selaras/commit/ab5aed3))
- Reduced motion, focus-obscured, and touch target gaps ([bb4490c](https://github.com/sewadahapp/selaras/commit/bb4490c))
- **table:** Cast row in the expandable example to fix a type error ([00137ef](https://github.com/sewadahapp/selaras/commit/00137ef))
- **select:** Stringify virtualizer item key to satisfy Vue's key type ([9326bbe](https://github.com/sewadahapp/selaras/commit/9326bbe))
- **table:** Make pinned columns actually sticky, fix custom cell slots ([a5a39b0](https://github.com/sewadahapp/selaras/commit/a5a39b0))
- **overlays:** Real focus rings, shared TooltipProvider, z-index tiers ([d1f1242](https://github.com/sewadahapp/selaras/commit/d1f1242))
- Stop referencing internal components by their prefixed global name ([5e55f5a](https://github.com/sewadahapp/selaras/commit/5e55f5a))
- **select:** The trigger has never been reachable by keyboard Tab ([115188b](https://github.com/sewadahapp/selaras/commit/115188b))
- **select:** Push the chevron/overflow tooltip to the trigger's edge in chip mode ([974454d](https://github.com/sewadahapp/selaras/commit/974454d))
- **select:** Keep +N more next to the visible content, not pushed to the edge ([be94402](https://github.com/sewadahapp/selaras/commit/be94402))
- **input,select:** Step the clear/dismiss icon one size down from the field ([553807e](https://github.com/sewadahapp/selaras/commit/553807e))
- **chip:** Fully rounded pill shape and centered remove button ([2384cf6](https://github.com/sewadahapp/selaras/commit/2384cf6))
- **badge:** Center the icon in icon-only mode ([9040d67](https://github.com/sewadahapp/selaras/commit/9040d67))
- **chip:** Highlight remove button on hover/active, tighten its padding ([2717a6d](https://github.com/sewadahapp/selaras/commit/2717a6d))
- **theme:** Give primary-100 real chroma, was reading as flat white ([1df7a22](https://github.com/sewadahapp/selaras/commit/1df7a22))
- **select:** Match the +N more overflow badge to the chips it counts ([5087b2a](https://github.com/sewadahapp/selaras/commit/5087b2a))
- **table:** Import Icon explicitly, needed for its script-side h() call ([4f16964](https://github.com/sewadahapp/selaras/commit/4f16964))
- **icon:** Fix every icon silently collapsing to 1em shortly after render ([e79db81](https://github.com/sewadahapp/selaras/commit/e79db81))
- **button:** Drop dead disabled key from the theme.value() call ([a6b0bce](https://github.com/sewadahapp/selaras/commit/a6b0bce))
- **table:** Annotate the header ref callback's implicit-any parameter ([dc82079](https://github.com/sewadahapp/selaras/commit/dc82079))
- **content-toc:** Fix the last section never activating, support multi-active ([f51d532](https://github.com/sewadahapp/selaras/commit/f51d532))
- **radio-group:** Make the hover/focus halo actually visible ([c83f186](https://github.com/sewadahapp/selaras/commit/c83f186))
- **radio-group:** Switch to a hollow-ring radio with a seamless hover disc ([78b82d4](https://github.com/sewadahapp/selaras/commit/78b82d4))
- **radio-group:** Fix the hover halo being invisible on real pages ([6fce284](https://github.com/sewadahapp/selaras/commit/6fce284))
- **radio-group:** Drop the focus-visible outline box, rely on the halo alone ([6997fec](https://github.com/sewadahapp/selaras/commit/6997fec))
- **radio-group:** Lighten the halo, thicken the ring, enlarge the dot ([d6540e8](https://github.com/sewadahapp/selaras/commit/d6540e8))
- **radio-group:** Invalid recolors the ring instead of adding a second one ([e133852](https://github.com/sewadahapp/selaras/commit/e133852))
- **switch:** Shrink the track/thumb to a more compact size ([1d4fb2b](https://github.com/sewadahapp/selaras/commit/1d4fb2b))
- **switch:** Remove the invalid ring's gap from the track ([b36e1d2](https://github.com/sewadahapp/selaras/commit/b36e1d2))
- **rtl:** Handle direction-dependent logic that class renames alone can't fix ([6d4ba5a](https://github.com/sewadahapp/selaras/commit/6d4ba5a))
- **date-picker:** Pin the trigger icon to the box's own end edge ([24cd9db](https://github.com/sewadahapp/selaras/commit/24cd9db))
- **date-picker:** Keep the range connecting fill after the range is committed ([72e2fde](https://github.com/sewadahapp/selaras/commit/72e2fde))
- **date-picker:** Widen the time steppers so the number is visible ([bbdafe5](https://github.com/sewadahapp/selaras/commit/bbdafe5))
- **input-number:** Scope the disabled-look to the input, not any child ([5d0a6a1](https://github.com/sewadahapp/selaras/commit/5d0a6a1))
- **date-picker:** Link the hour stepper's meridiem to its own boundary ([e7bec41](https://github.com/sewadahapp/selaras/commit/e7bec41))
- **button:** Suppress ripple on the text variant ([9a1e7be](https://github.com/sewadahapp/selaras/commit/9a1e7be))
- **tabs:** Actually animate the sliding indicator ([4e39457](https://github.com/sewadahapp/selaras/commit/4e39457))
- **accordion:** Stop resizing width on open/close, animate content height ([0b371ea](https://github.com/sewadahapp/selaras/commit/0b371ea))
- **playground:** Silence unresolvable vite.optimizeDeps.include warning ([f2e8da9](https://github.com/sewadahapp/selaras/commit/f2e8da9))
- Hover ring no longer overrides the primary focus ring ([25dcc3b](https://github.com/sewadahapp/selaras/commit/25dcc3b))
- **table:** Suppress built-in pagination UI under manualPagination ([b5c9260](https://github.com/sewadahapp/selaras/commit/b5c9260))
- **checkbox,switch:** Invalid no longer loses to color on the checked state ([cfddd19](https://github.com/sewadahapp/selaras/commit/cfddd19))
- **date-picker:** Resolve type errors from ref-wrapped date/time values ([e59de44](https://github.com/sewadahapp/selaras/commit/e59de44))
- **avatar:** Stop clipping status dot and nest docs sections under usage ([4e215b2](https://github.com/sewadahapp/selaras/commit/4e215b2))
- **avatar:** Clip content without clipping the status dot ([1075b0a](https://github.com/sewadahapp/selaras/commit/1075b0a))
- **avatar:** Center the fallback icon/text within the avatar ([e10cb2e](https://github.com/sewadahapp/selaras/commit/e10cb2e))
- **playground:** Stop dev:generate failing on the homepage's SSR crash ([97afd51](https://github.com/sewadahapp/selaras/commit/97afd51))
- **modal:** Pin the footer to the bottom in fullscreen ([60c5117](https://github.com/sewadahapp/selaras/commit/60c5117))
- **navigation-menu:** Widen cramped dropdown, add customization slots ([56adfb7](https://github.com/sewadahapp/selaras/commit/56adfb7))
- **navigation-menu:** Position the dropdown under its own trigger ([6757d9d](https://github.com/sewadahapp/selaras/commit/6757d9d))
- **navigation-menu:** Stop the dropdown floating over the trigger row ([5cdb4ce](https://github.com/sewadahapp/selaras/commit/5cdb4ce))
- **navigation-menu:** Stop custom dropdown content clipping at the edge ([801a3a7](https://github.com/sewadahapp/selaras/commit/801a3a7))
- **navigation-menu:** Stop wasted grid space, add richer vertical example ([adca5f3](https://github.com/sewadahapp/selaras/commit/adca5f3))
- **popover:** Give the arrow a border matching its container ([b7e483f](https://github.com/sewadahapp/selaras/commit/b7e483f))
- **date-picker:** Use shallowRef in examples/docs, not ref ([67faa70](https://github.com/sewadahapp/selaras/commit/67faa70))
- **switch,checkbox:** Description now sits on its own line under the label ([c6b934c](https://github.com/sewadahapp/selaras/commit/c6b934c))
- **date-picker:** Show the arrow in single-date mode ([4dd0108](https://github.com/sewadahapp/selaras/commit/4dd0108))
- **modal,slideover:** Give useModal/useSlideover explicit return types ([c52531a](https://github.com/sewadahapp/selaras/commit/c52531a))
- **navigation-menu:** Stop importing a ButtonVariants type button.ts never exported ([9e281ef](https://github.com/sewadahapp/selaras/commit/9e281ef))
- **code-group:** Wrap ::code-group markdown blocks in ClientOnly ([06e550e](https://github.com/sewadahapp/selaras/commit/06e550e))
- **docs:** Stretch multi-item example wrappers to their demo box width ([ea7479d](https://github.com/sewadahapp/selaras/commit/ea7479d))
- **docs:** Stretch the remaining Slider example wrappers to full width ([27cf565](https://github.com/sewadahapp/selaras/commit/27cf565))
- **slider:** Give the filled range its own cross-axis size ([4220366](https://github.com/sewadahapp/selaras/commit/4220366))
- **prose:** Exclude .not-prose from every remaining prose.css rule ([853bf6b](https://github.com/sewadahapp/selaras/commit/853bf6b))
- **navigation-menu:** Fix keyboard focus bugs in the collapsed flyout ([3e008a6](https://github.com/sewadahapp/selaras/commit/3e008a6))
- **navigation-menu:** Stop the collapsed flyout wrapping Tab to its first item ([ae8518e](https://github.com/sewadahapp/selaras/commit/ae8518e))
- **prose:** Match code block background to its header row ([31bb28a](https://github.com/sewadahapp/selaras/commit/31bb28a))
- **color-picker:** Reword a theme comment to stop breaking CSS generation ([1e8eaa1](https://github.com/sewadahapp/selaras/commit/1e8eaa1))
- **playground:** Fix production SSR crash in Reka compound components ([9086350](https://github.com/sewadahapp/selaras/commit/9086350))
- **playground:** Stop dev:generate failing on demo placeholder links ([9b9d28f](https://github.com/sewadahapp/selaras/commit/9b9d28f))
- **docs:** Drop the ClientOnly workaround from CodeGroup ([3bd847f](https://github.com/sewadahapp/selaras/commit/3bd847f))
- **radio-group:** Correct label baseline when an item has a description ([484e0f5](https://github.com/sewadahapp/selaras/commit/484e0f5))
- **command-palette:** Stop the docs demo double-opening with the real search ([b408447](https://github.com/sewadahapp/selaras/commit/b408447))
- **docs:** Fix Button variants example rendering with no spacing ([8a6db46](https://github.com/sewadahapp/selaras/commit/8a6db46))
- **checkbox,switch:** Correct label baseline when an item has a description ([dabbd49](https://github.com/sewadahapp/selaras/commit/dabbd49))
- **docs:** Blend the Splitter demo's resize handle into its own panel colors ([790ccf5](https://github.com/sewadahapp/selaras/commit/790ccf5))
- **file-tree:** Stop a ui.root override wiping nested-level indentation ([5194f71](https://github.com/sewadahapp/selaras/commit/5194f71))
- **theme:** Clean up dead code, hardcoded white, and dark-mode soft tint ([0ecfcb9](https://github.com/sewadahapp/selaras/commit/0ecfcb9))
- **theme:** Use neutral-25 for foreground-on-solid text, not neutral-50 ([c3e6028](https://github.com/sewadahapp/selaras/commit/c3e6028))
- **theme:** Give neutral's other components the dedicated token set too ([c944f65](https://github.com/sewadahapp/selaras/commit/c944f65))
- **navigation-menu,content-navigation:** Stop nav rail bleeding into a nested group's own space ([08dab85](https://github.com/sewadahapp/selaras/commit/08dab85))
- **navigation-menu,content-navigation:** Stop the trunk line overshooting a group's last child ([8075059](https://github.com/sewadahapp/selaras/commit/8075059))
- **navigation-menu,content-navigation:** Drop root-level rail, nudge NavigationMenu's rail right ([7c92563](https://github.com/sewadahapp/selaras/commit/7c92563))
- **navigation-menu:** Stop double-counting the rail's gutter offset ([b2f25f5](https://github.com/sewadahapp/selaras/commit/b2f25f5))
- **docs:** Stop nearly every doc page overflowing horizontally on mobile ([7756f6d](https://github.com/sewadahapp/selaras/commit/7756f6d))
- **playground:** Declare tailwindcss as its own explicit dependency ([1df8dc2](https://github.com/sewadahapp/selaras/commit/1df8dc2))
- **ci:** Install bun before dependency install ([25e3725](https://github.com/sewadahapp/selaras/commit/25e3725))
- **ci:** Run scripts under bun's runtime, not node ([33385d6](https://github.com/sewadahapp/selaras/commit/33385d6))
- **ci:** Install better-sqlite3 instead of forcing bun's runtime ([47344be](https://github.com/sewadahapp/selaras/commit/47344be))
- **theme:** Fix @source globs never matching in a published install ([2fe91ae](https://github.com/sewadahapp/selaras/commit/2fe91ae))
- **theme:** Reset Chromium's focus-visible outline-offset on links ([e66ca6c](https://github.com/sewadahapp/selaras/commit/e66ca6c))
- **theme:** Add focus-visible rings to links with none at all ([796e75c](https://github.com/sewadahapp/selaras/commit/796e75c))
- Resolve real type errors, invisible all session under bun's runtime ([f4fa948](https://github.com/sewadahapp/selaras/commit/f4fa948))
- **modal,drawer,slideover:** Silence spurious dev warnings and register a11y title/description under the content slot ([f3b8309](https://github.com/sewadahapp/selaras/commit/f3b8309))
- **command-palette,select,date-picker,color-picker:** Add missing sr-only descriptions ([f34c639](https://github.com/sewadahapp/selaras/commit/f34c639))
- **playground:** Pin vue-router as a devDependency to fix vue-tsc plugin resolution ([62fb94b](https://github.com/sewadahapp/selaras/commit/62fb94b))
- **release:** Publish to npm before committing/tagging/creating the GitHub release ([d54bad4](https://github.com/sewadahapp/selaras/commit/d54bad4))
- **avatar:** Give AvatarGroup its own overflow message ([85e3d38](https://github.com/sewadahapp/selaras/commit/85e3d38))
- **stepper:** Anchor the connector line with a logical inset ([6fd15a5](https://github.com/sewadahapp/selaras/commit/6fd15a5))

### 💅 Refactors

- **select:** Use real Chip for the non-creatable trigger's tags too ([097dd02](https://github.com/sewadahapp/selaras/commit/097dd02))
- **icon:** Route every component through SIcon, drop its size prop ([6736f73](https://github.com/sewadahapp/selaras/commit/6736f73))
- **radio-group:** Skip the wrapper span for items without a description ([085eeb4](https://github.com/sewadahapp/selaras/commit/085eeb4))
- **ripple:** Switch to explicit import, add app.config toggle and a public export ([35e6a35](https://github.com/sewadahapp/selaras/commit/35e6a35))
- **theme:** Convert physical directional classes to logical ones ([2a9e981](https://github.com/sewadahapp/selaras/commit/2a9e981))
- **table:** Use Pagination for Table's pagination controls ([6207b64](https://github.com/sewadahapp/selaras/commit/6207b64))
- **overlays:** ⚠️  Rename modelValue to open across Modal, Slideover, Popover ([dac99d4](https://github.com/sewadahapp/selaras/commit/dac99d4))
- **theme:** ⚠️  Rename XSlots to XThemeSlots, export Popover's types ([6da3dc2](https://github.com/sewadahapp/selaras/commit/6da3dc2))
- **accordion,collapsible,navigation-menu,scroll-area:** Drop the ClientOnly SSR workaround ([d66730d](https://github.com/sewadahapp/selaras/commit/d66730d))
- **docs:** Share one useDocsNavigation composable ([e338d95](https://github.com/sewadahapp/selaras/commit/e338d95))
- **table:** Reword column-flattening comments ([260a767](https://github.com/sewadahapp/selaras/commit/260a767))

### 📖 Documentation

- **playground:** Add a reference page per v1 component ([889b692](https://github.com/sewadahapp/selaras/commit/889b692))
- **playground:** Add checkbox, radio group, switch and textarea pages ([aba0995](https://github.com/sewadahapp/selaras/commit/aba0995))
- **playground:** Document select's full API and add autocomplete page ([81091b1](https://github.com/sewadahapp/selaras/commit/81091b1))
- **playground:** Live-preview button via a components/content demo ([f76f323](https://github.com/sewadahapp/selaras/commit/f76f323))
- **playground:** Generic ComponentExample wrapper, matching a comparable docs pattern ([994870d](https://github.com/sewadahapp/selaras/commit/994870d))
- **playground:** Standardize checkbox demo on the ComponentExample pattern ([fb99f5a](https://github.com/sewadahapp/selaras/commit/fb99f5a))
- **select:** Add live examples for searchable, multiple, virtualize, custom objects and grouped options ([9396702](https://github.com/sewadahapp/selaras/commit/9396702))
- Replace remaining "see it live on home page" with live examples ([be7fad3](https://github.com/sewadahapp/selaras/commit/be7fad3))
- **select:** Add a comma-display multiple-selection example ([29410d6](https://github.com/sewadahapp/selaras/commit/29410d6))
- **table:** Add Table docs page with basic and grouped-header examples ([c255009](https://github.com/sewadahapp/selaras/commit/c255009))
- **playground:** Rewire docs site onto the new component kit ([8d374c7](https://github.com/sewadahapp/selaras/commit/8d374c7))
- **kit:** Add docs pages for the new component kit ([05f3efe](https://github.com/sewadahapp/selaras/commit/05f3efe))
- **playground:** Wire Header and dark mode into the docs site ([991b10a](https://github.com/sewadahapp/selaras/commit/991b10a))
- **playground:** Group component docs pages into categorized folders ([24fe983](https://github.com/sewadahapp/selaras/commit/24fe983))
- **select:** Restructure docs for fuller section coverage ([013f7e7](https://github.com/sewadahapp/selaras/commit/013f7e7))
- Drop direct references to other UI libraries ([35b22da](https://github.com/sewadahapp/selaras/commit/35b22da))
- **autocomplete:** Restructure docs for fuller coverage ([bc1b420](https://github.com/sewadahapp/selaras/commit/bc1b420))
- **button:** Restructure docs for fuller coverage ([55ea128](https://github.com/sewadahapp/selaras/commit/55ea128))
- **input:** Restructure docs for fuller coverage ([0d428e5](https://github.com/sewadahapp/selaras/commit/0d428e5))
- Stop naming other UI libraries in prose ([689fec0](https://github.com/sewadahapp/selaras/commit/689fec0))
- Stop naming a specific icon module directly in prose ([34332b9](https://github.com/sewadahapp/selaras/commit/34332b9))
- **badge:** Add solid variant to the icon-only example ([dfae1f0](https://github.com/sewadahapp/selaras/commit/dfae1f0))
- Replace boilerplate README, drop version to 0.1.0 ([15105a0](https://github.com/sewadahapp/selaras/commit/15105a0))
- Remove external library names from code comments ([b3be3c3](https://github.com/sewadahapp/selaras/commit/b3be3c3))
- **radio-group:** Restructure docs for fuller coverage ([71bf2da](https://github.com/sewadahapp/selaras/commit/71bf2da))
- **radio-group:** Document sizes, orientation, card style, string items, slots ([2411a18](https://github.com/sewadahapp/selaras/commit/2411a18))
- **radio-group:** Add live examples for fully-disabled and invalid groups ([5ce6e7d](https://github.com/sewadahapp/selaras/commit/5ce6e7d))
- **input:** Add a live example for the invalid state ([8d04d0b](https://github.com/sewadahapp/selaras/commit/8d04d0b))
- **radio-group:** Document the description field ([4e8ac26](https://github.com/sewadahapp/selaras/commit/4e8ac26))
- **checkbox:** Restructure docs for fuller coverage ([0dca56a](https://github.com/sewadahapp/selaras/commit/0dca56a))
- **checkbox:** Add checkIcon/indeterminateIcon to the ui prop's slot list ([b1dcf05](https://github.com/sewadahapp/selaras/commit/b1dcf05))
- **switch:** Restructure docs for fuller coverage ([75e008c](https://github.com/sewadahapp/selaras/commit/75e008c))
- **date-picker:** Add an example combining range and button trigger mode ([29c1954](https://github.com/sewadahapp/selaras/commit/29c1954))
- **autocomplete:** Add its own arrow example, matching Clear's treatment ([ccebc0d](https://github.com/sewadahapp/selaras/commit/ccebc0d))
- **button-group:** Give ButtonGroup its own docs page ([aaf57e5](https://github.com/sewadahapp/selaras/commit/aaf57e5))
- Add "In markdown" sections to already-shipped components ([c02b935](https://github.com/sewadahapp/selaras/commit/c02b935))
- Document useIcons and point icon.md at it ([1ca9bdf](https://github.com/sewadahapp/selaras/commit/1ca9bdf))
- Document SApp and fix installation guide never mentioning it ([57a1dfb](https://github.com/sewadahapp/selaras/commit/57a1dfb))
- **overlays:** Fix stale content-slot claims, add useDrawer page ([d3c1e10](https://github.com/sewadahapp/selaras/commit/d3c1e10))
- **overlays:** Document missing props/events/slots ([490d928](https://github.com/sewadahapp/selaras/commit/490d928))
- Add missing ContentSurround component page ([2b78889](https://github.com/sewadahapp/selaras/commit/2b78889))
- **forms:** Document mobileModal and other missing props/sections ([8577bd3](https://github.com/sewadahapp/selaras/commit/8577bd3))
- **data,layout:** Fix table.md emits/types, splitter.md slot/methods ([d1ac4cf](https://github.com/sewadahapp/selaras/commit/d1ac4cf))
- **elements:** Fix button.md slots, avatar.md types, alert.md caveat ([b923524](https://github.com/sewadahapp/selaras/commit/b923524))
- **navigation:** Add missing Events tables and 3 live examples ([47b1b2c](https://github.com/sewadahapp/selaras/commit/47b1b2c))
- **typography:** Document Prose family props, fix several thin pages ([aa0d27e](https://github.com/sewadahapp/selaras/commit/aa0d27e))
- **dashboard,documentation-blocks:** Fix wrong default, add combined layout example ([4c3d43f](https://github.com/sewadahapp/selaras/commit/4c3d43f))
- Document v-ripple's global app.config.ripple toggle ([73afc96](https://github.com/sewadahapp/selaras/commit/73afc96))
- **elements:** Add theme-source blocks to all 13 pages ([966901a](https://github.com/sewadahapp/selaras/commit/966901a))
- **forms:** Add theme-source blocks to all 16 pages ([dfec3af](https://github.com/sewadahapp/selaras/commit/dfec3af))
- **layout,data:** Add theme-source blocks, skip genuinely theme-less components ([2003c71](https://github.com/sewadahapp/selaras/commit/2003c71))
- **navigation:** Add theme-source blocks to all 8 pages ([77c9c4a](https://github.com/sewadahapp/selaras/commit/77c9c4a))
- **overlays:** Add theme-source blocks to all 10 pages ([c0a3a4b](https://github.com/sewadahapp/selaras/commit/c0a3a4b))
- **typography:** Add theme-source blocks, skip CodeGroup ([963b851](https://github.com/sewadahapp/selaras/commit/963b851))
- **dashboard,documentation-blocks:** Add theme-source blocks ([f73a17f](https://github.com/sewadahapp/selaras/commit/f73a17f))
- **theming:** Document how to actually recolor a role ([357846e](https://github.com/sewadahapp/selaras/commit/357846e))
- **theming:** Note @theme static as a fallback for a brand-new color ([d2d7cc8](https://github.com/sewadahapp/selaras/commit/d2d7cc8))
- **introduction:** Add an acknowledgments section ([5efd00a](https://github.com/sewadahapp/selaras/commit/5efd00a))
- **forms:** Document 3rd-party validation library integration ([a300e79](https://github.com/sewadahapp/selaras/commit/a300e79))

### 🏡 Chore

- Scaffold nuxt module boilerplate ([5f70725](https://github.com/sewadahapp/selaras/commit/5f70725))
- **playground:** Demo input, tooltip and tabs ([37c2a8d](https://github.com/sewadahapp/selaras/commit/37c2a8d))
- **playground:** Demo dropdown, modal, toast and select ([d17304f](https://github.com/sewadahapp/selaras/commit/d17304f))
- Add dev:generate and dev:preview scripts ([b1293f4](https://github.com/sewadahapp/selaras/commit/b1293f4))
- **lint:** Switch from @nuxt/eslint-config to @antfu/eslint-config ([28d74c4](https://github.com/sewadahapp/selaras/commit/28d74c4))
- **playground:** Point modules at ../src/module directly ([5c5df07](https://github.com/sewadahapp/selaras/commit/5c5df07))
- Gitignore .claude ([7a0410e](https://github.com/sewadahapp/selaras/commit/7a0410e))
- Scrub remaining external library names from comments and docs ([9ea43b9](https://github.com/sewadahapp/selaras/commit/9ea43b9))
- Update repo references for the sewadahapp/selaras move ([65f17ee](https://github.com/sewadahapp/selaras/commit/65f17ee))
- **release:** V0.1.1 ([d62e24d](https://github.com/sewadahapp/selaras/commit/d62e24d))
- **release:** V0.1.1" ([12ee294](https://github.com/sewadahapp/selaras/commit/12ee294))
- Rename package to @sewadah/selaras ([e4096de](https://github.com/sewadahapp/selaras/commit/e4096de))

### ✅ Tests

- Add automated test suite (Vitest + @nuxt/test-utils) ([f2de842](https://github.com/sewadahapp/selaras/commit/f2de842))
- Cover Table, Tabs, and CodeGroup ([2e03228](https://github.com/sewadahapp/selaras/commit/2e03228))
- Cover the remaining untested interactive components ([53e9ce5](https://github.com/sewadahapp/selaras/commit/53e9ce5))
- **navigation-menu:** Fix bad icon name in test fixture ([82392cc](https://github.com/sewadahapp/selaras/commit/82392cc))

### 🎨 Styles

- **playground:** Widen docs layout max-width ([22f8313](https://github.com/sewadahapp/selaras/commit/22f8313))
- **tabs:** Square off the pill variant's corners ([ac373c5](https://github.com/sewadahapp/selaras/commit/ac373c5))
- **navigation-menu:** Tighten the vertical rail's gutter to ps-1.5 ([20f6038](https://github.com/sewadahapp/selaras/commit/20f6038))
- **file-tree:** Nudge nested rows right with ms-3 ([ef47737](https://github.com/sewadahapp/selaras/commit/ef47737))

### 🤖 CI

- Add a typecheck job ([58dabaf](https://github.com/sewadahapp/selaras/commit/58dabaf))
- Trigger on master instead of a main branch that never existed ([aaf04e4](https://github.com/sewadahapp/selaras/commit/aaf04e4))
- Pin setup-bun to 1.4.0, matching local dev ([1655d2f](https://github.com/sewadahapp/selaras/commit/1655d2f))

#### ⚠️ Breaking Changes

- **types:** ⚠️  Export named Props/Emits/Slots interfaces for every component ([f1f0688](https://github.com/sewadahapp/selaras/commit/f1f0688))
- **docs:** ⚠️  Add a /blocks section and generalize the docs catch-all route ([0a24f0b](https://github.com/sewadahapp/selaras/commit/0a24f0b))
- **module:** ⚠️  Stop auto-injecting theme.css, support bare `@import "selaras"` ([4c2d9e7](https://github.com/sewadahapp/selaras/commit/4c2d9e7))
- **module:** ⚠️  Make tailwindcss a peer dependency ([95a7180](https://github.com/sewadahapp/selaras/commit/95a7180))
- **overlays:** ⚠️  Rename modelValue to open across Modal, Slideover, Popover ([dac99d4](https://github.com/sewadahapp/selaras/commit/dac99d4))
- **theme:** ⚠️  Rename XSlots to XThemeSlots, export Popover's types ([6da3dc2](https://github.com/sewadahapp/selaras/commit/6da3dc2))

### ❤️ Contributors

- Wicaksana Pratama <wicaksanapratama@gmail.com>

