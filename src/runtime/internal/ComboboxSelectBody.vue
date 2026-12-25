<script setup lang="ts">
import type { SelectModelValue } from '../utils/select-contracts'
import type { ResolvedItemOption, SelectItems, SelectOption } from './combobox-select'
import {
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxViewport,
  ComboboxVirtualizer,
  ListboxContent,
  ListboxFilter,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIndicator,
  ListboxVirtualizer,
  useFilter,
} from 'reka-ui'
import { computed, mergeProps, ref, useId } from 'vue'
import Icon from '../components/Icon.vue'
import { useIcons } from '../composables/use-icons'
import { useMessages } from '../composables/use-messages'
import { useActiveDescendant } from './active-descendant'
import { isOptionGroup } from './combobox-select'

defineOptions({ inheritAttrs: false })

const props = defineProps<ComboboxSelectBodyProps>()

const emit = defineEmits<ComboboxSelectBodyEmits>()

// Share option/slot rendering while letting each surface own interaction:
// ComboboxContent owns a popup; Dialog owns a modal Listbox surface.
export interface ComboboxSelectBodyProps {
  listbox?: boolean
  listboxId?: string
  searchable?: boolean
  creatable?: boolean
  multiple?: boolean
  forceSelection?: boolean
  selectedValues?: SelectModelValue[]
  searchText: string
  displayValue: (value: unknown) => string
  items: SelectItems
  flatOptions: ResolvedItemOption[]
  virtualizeConfig: { estimateSize: number, overscan: number } | null
  virtualizedOptions: ResolvedItemOption[]
  toOption: (entry: SelectOption | SelectModelValue) => ResolvedItemOption
  groupOptions: (group: { items: readonly (SelectOption | SelectModelValue)[] }) => ResolvedItemOption[]
  onSearchKeydown: (event: KeyboardEvent) => void
  onSearchBlur: () => void
  searchWrapperProps?: Record<string, unknown>
  searchInputProps?: Record<string, unknown>
  viewportProps?: Record<string, unknown>
  emptyProps?: Record<string, unknown>
  groupProps?: Record<string, unknown>
  itemProps?: Record<string, unknown>
  itemIndicatorProps?: Record<string, unknown>
}

export interface ComboboxSelectBodyEmits {
  'update:searchText': [value: string]
}

const icons = useIcons()
const messages = useMessages()
const generatedListboxId = `selaras-select-options-${useId()}`
const listboxId = computed(() => props.listboxId ?? generatedListboxId)
const searchInput = ref<{ $el: HTMLElement }>()
useActiveDescendant(() => searchInput.value?.$el, () => [props.searchText, props.flatOptions])
const { contains } = useFilter({ sensitivity: 'base' })
const primitives = computed(() => props.listbox
  ? { input: ListboxFilter, viewport: ListboxContent, group: ListboxGroup, label: ListboxGroupLabel, item: ListboxItem, indicator: ListboxItemIndicator, virtualizer: ListboxVirtualizer }
  : { input: ComboboxInput, viewport: ComboboxViewport, group: ComboboxGroup, label: ComboboxLabel, item: ComboboxItem, indicator: ComboboxItemIndicator, virtualizer: ComboboxVirtualizer })
function matches(option: ResolvedItemOption) {
  return !(props.listbox || (props.creatable && props.multiple)) || !props.searchable || contains(option.label, props.searchText)
}
const visibleOptions = computed(() => props.flatOptions.filter(matches))
const createText = computed(() => {
  if (!props.creatable || !props.multiple || props.forceSelection)
    return ''
  const text = props.searchText.trim()
  const lower = text.toLowerCase()
  if (!text || props.flatOptions.some(option => String(option.value).toLowerCase() === lower || option.label.toLowerCase() === lower)
    || props.selectedValues?.some(value => typeof value === 'string' && value.toLowerCase() === lower)) {
    return ''
  }
  return text
})
const virtualOptions = computed(() => {
  const options = props.listbox ? visibleOptions.value : props.virtualizedOptions
  return createText.value
    ? [{ value: createText.value, key: `create:${createText.value}`, label: messages.value.createOption(createText.value), disabled: false, raw: undefined }, ...options]
    : options
})
function onItemSelect(event: Event, value: SelectModelValue) {
  if (!props.creatable || !props.multiple || !props.selectedValues?.includes(value))
    return
  // Autocomplete chips own removal. Choosing a suggestion that's already a
  // chip should not use Reka's multiple-listbox toggle to remove it.
  event.preventDefault()
  emit('update:searchText', '')
}
const filterInputProps = computed(() => mergeProps(
  props.listbox
    ? { 'role': 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': true, 'aria-controls': listboxId.value, 'aria-label': messages.value.search }
    : { 'displayValue': props.displayValue, 'aria-controls': listboxId.value },
  props.searchInputProps ?? {},
))
function focusSearch() {
  const element = searchInput.value?.$el
  if (!element)
    return false
  element.focus()
  return true
}
defineExpose({ focusSearch, searchElement: computed(() => searchInput.value?.$el as HTMLInputElement | undefined) })
</script>

<template>
  <slot name="header" />

  <div v-if="searchable && (!creatable || listbox)" v-bind="searchWrapperProps">
    <slot name="filter-icon">
      <Icon :name="icons.search" class="size-4 text-[var(--selaras-resolved-text-muted)]" />
    </slot>
    <component
      :is="primitives.input"
      ref="searchInput"
      :model-value="searchText"
      :placeholder="messages.search"
      v-bind="filterInputProps"
      @update:model-value="(value) => emit('update:searchText', String(value ?? ''))"
      @keydown="onSearchKeydown"
      @blur="onSearchBlur"
    />
  </div>

  <div v-if="flatOptions.length === 0 && !createText" v-bind="emptyProps">
    <slot name="empty">
      {{ messages.noOptions }}
    </slot>
  </div>
  <div v-else-if="listbox && visibleOptions.length === 0 && !createText" v-bind="emptyProps">
    <slot name="empty-filter">
      {{ messages.noResultsFound }}
    </slot>
  </div>
  <div v-else-if="creatable && multiple && visibleOptions.length === 0 && !createText" v-bind="emptyProps">
    <slot name="empty-filter">
      {{ messages.noResultsFound }}
    </slot>
  </div>
  <!-- Reka 2.12 marks this as a disabled option, which is only valid inside the listbox below. -->
  <ComboboxEmpty v-else-if="!listbox && !(creatable && multiple)" v-bind="emptyProps" :role="undefined" :aria-disabled="undefined">
    <slot name="empty-filter">
      {{ messages.noResultsFound }}
    </slot>
  </ComboboxEmpty>

  <component :is="primitives.viewport" as-child v-bind="viewportProps">
    <div :id="listboxId" role="listbox" :aria-label="messages.select" :aria-multiselectable="multiple || undefined">
      <!-- Virtual row measurement needs client DOM, including default-open surfaces. -->
      <ClientOnly v-if="virtualizeConfig">
        <component
          :is="primitives.virtualizer"
          v-slot="{ option, virtualItem }"
          :options="virtualOptions"
          :estimate-size="virtualizeConfig.estimateSize"
          :overscan="virtualizeConfig.overscan"
        >
          <component
            :is="primitives.item"
            :key="String(virtualItem.key)"
            :value="option.value"
            :disabled="option.disabled"
            :data-selaras-create-option="option.raw === undefined || undefined"
            :style="{ position: 'absolute', top: 0, left: 0, right: 0, transform: `translateY(${virtualItem.start}px)`, height: `${virtualItem.size}px` }"
            v-bind="itemProps"
            @select="onItemSelect($event, option.value)"
          >
            <template v-if="option.raw === undefined">
              {{ option.label }}
            </template>
            <template v-else>
              <slot name="item" :item="option.raw">
                {{ option.label }}
              </slot>
              <component :is="primitives.indicator" v-bind="itemIndicatorProps">
                <Icon :name="icons.check" class="size-4" />
              </component>
            </template>
          </component>
        </component>
      </ClientOnly>

      <template v-else>
        <component :is="primitives.item" v-if="createText" :value="createText" data-selaras-create-option v-bind="itemProps">
          {{ messages.createOption(createText) }}
        </component>
        <template v-for="(entry, index) in items" :key="index">
          <component :is="primitives.group" v-if="isOptionGroup(entry) && groupOptions(entry).some(matches)">
            <component :is="primitives.label" v-bind="groupProps">
              <slot name="group" :group="entry">
                {{ entry.label }}
              </slot>
            </component>
            <component
              :is="primitives.item"
              v-for="option in groupOptions(entry).filter(matches)"
              :key="option.key"
              :value="option.value"
              :disabled="option.disabled"
              v-bind="itemProps"
              @select="onItemSelect($event, option.value)"
            >
              <slot name="item" :item="option.raw">
                {{ option.label }}
              </slot>
              <component :is="primitives.indicator" v-bind="itemIndicatorProps">
                <Icon :name="icons.check" class="size-4" />
              </component>
            </component>
          </component>
          <component
            :is="primitives.item"
            v-else-if="!isOptionGroup(entry) && matches(toOption(entry))"
            :value="toOption(entry).value"
            :disabled="toOption(entry).disabled"
            v-bind="itemProps"
            @select="onItemSelect($event, toOption(entry).value)"
          >
            <slot name="item" :item="entry">
              {{ toOption(entry).label }}
            </slot>
            <component :is="primitives.indicator" v-bind="itemIndicatorProps">
              <Icon :name="icons.check" class="size-4" />
            </component>
          </component>
        </template>
      </template>
    </div>
  </component>

  <slot name="footer" />
</template>
