import type { DateValue } from '@internationalized/date'
import type { DOMWrapper } from '@vue/test-utils'
import { CalendarDate, CalendarDateTime, Time } from '@internationalized/date'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { updateAppConfig } from '#app'
import DatePicker from '../../src/runtime/components/DatePicker.vue'
import Theme from '../../src/runtime/components/Theme.vue'
import './helpers/adaptive-breakpoint'

// DatePickerContent teleports into document.body once opened, same as
// Modal's DialogContent (see modal.test.ts) - query document.body directly
// for anything inside the popover. Nothing auto-unmounts a teleported node
// between tests, so unmount explicitly - otherwise a later test's query can
// match a previous test's stale, already-torn-down button.
let wrapper: Awaited<ReturnType<typeof mountSuspended>> | undefined

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

async function openCalendar(w: Awaited<ReturnType<typeof mountSuspended>>) {
  await w.find('button[aria-label="Date picker"]').trigger('click')
  await new Promise(resolve => setTimeout(resolve, 50))
}

function dayButton(text: string) {
  return Array.from(document.body.querySelectorAll('td button')).find(b => b.textContent?.trim() === text) as HTMLButtonElement
}

async function openRangeCalendar(w: Awaited<ReturnType<typeof mountSuspended>>) {
  await w.find('button[aria-label="Date range picker"]').trigger('click')
  await new Promise(resolve => setTimeout(resolve, 50))
}

async function openTimePicker(w: Awaited<ReturnType<typeof mountSuspended>>) {
  await w.find('button[aria-label="Time picker"]').trigger('click')
  await new Promise(resolve => setTimeout(resolve, 50))
}

function viewGridButton(text: string) {
  return Array.from(document.body.querySelectorAll('button')).find(b => b.textContent?.trim() === text) as HTMLButtonElement | undefined
}

async function clickAndWait(el: HTMLElement) {
  el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
  await new Promise(resolve => setTimeout(resolve, 50))
}

describe('datePicker', () => {
  it.each([
    { mode: 'single', range: false, timeOnly: false },
    { mode: 'range', range: true, timeOnly: false },
    { mode: 'time', range: false, timeOnly: true },
  ])('shares global and local field overrides between both $mode trigger modes', async (mode) => {
    updateAppConfig({ selaras: { ui: { datePicker: { slots: { field: 'ring-[#7f8a82] bg-[#f0f4f1]' } } } } })
    try {
      wrapper = await mountSuspended(defineComponent({
        render: () => h('div', ['field', 'button'].map(triggerMode => h(DatePicker, {
          ...mode,
          triggerMode: triggerMode as 'field' | 'button',
          ui: { field: { 'data-surface': triggerMode } },
        }))),
      }))
      for (const triggerMode of ['field', 'button']) {
        const surface = wrapper.find(`[data-surface="${triggerMode}"]`)
        expect(surface.classes()).toContain('ring-[#7f8a82]')
        expect(surface.classes()).toContain('bg-[#f0f4f1]')
      }
      wrapper.unmount()
      wrapper = await mountSuspended(DatePicker, {
        props: { ...mode, triggerMode: 'button', ui: { field: { 'class': 'ring-[#123456]', 'data-surface': 'local' } } },
      })
      const local = wrapper.find('[data-surface="local"]')
      expect(local.element.tagName).toBe('BUTTON')
      expect(local.classes()).toContain('ring-[#123456]')
      expect(local.classes()).not.toContain('ring-[#7f8a82]')
    }
    finally {
      updateAppConfig({ selaras: { ui: { datePicker: undefined } } })
    }
  })

  it.each(['sm', 'md', 'lg'] as const)('applies scoped field variants and focus colors to a %s button trigger', async (size) => {
    const invalid = ref(true)
    wrapper = await mountSuspended(defineComponent({
      render: () => h(Theme, { ui: { datePicker: { compoundVariants: [{ size, invalid: true, class: { field: 'rounded-none' } }] } } }, () =>
        h(DatePicker, { triggerMode: 'button', size, invalid: invalid.value, activeColor: 'success', ui: { field: { 'data-surface': 'button' } } })),
    }))
    const surface = wrapper.find('[data-surface="button"]')
    expect(surface.classes()).toContain('rounded-none')
    expect(surface.classes()).toContain({ sm: 'h-8', md: 'h-10', lg: 'h-11' }[size])
    expect(surface.classes()).toContain('ring-[var(--_selaras-color-border)]')
    expect(surface.classes()).toContain('focus-within:ring-[var(--_selaras-color-focus)]')
    expect(surface.attributes('data-selaras-color')).toBe('danger')
    expect(surface.attributes('aria-invalid')).toBe('true')
    invalid.value = false
    await nextTick()
    expect(surface.attributes('data-selaras-color')).toBe('success')
  })

  it.each(['field', 'button'] as const)('disables the time-only %s trigger', async (triggerMode) => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, triggerMode, disabled: true } })
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
    await wrapper.find('button').trigger('click')
    expect(document.body.querySelector('[role="dialog"]')).toBeNull()
  })

  it.each([{ range: false, timeOnly: false }, { range: true, timeOnly: false }, { range: false, timeOnly: true }])('renders its $range/$timeOnly panel inline when portal is false', async (mode) => {
    wrapper = await mountSuspended(DatePicker, { props: { ...mode, open: true, portal: false, positioning: { side: 'top', align: 'end' } } })
    await vi.waitFor(() => expect(wrapper!.find('[role=dialog]').exists()).toBe(true))
    expect(wrapper.find('[role=dialog]').attributes('data-side')).toBe('top')
  })

  it('uses a caller-provided portal target for its built-in calendar portal', async () => {
    const target = document.createElement('div')
    target.id = 'calendar-portal-target'
    document.body.appendChild(target)
    try {
      wrapper = await mountSuspended(DatePicker, { props: { open: true, portal: '#calendar-portal-target' } })
      expect(target.querySelector('[role=dialog]')).toBeTruthy()
    }
    finally {
      wrapper?.unmount()
      wrapper = undefined
      target.remove()
    }
  })

  it('preserves a template-style controlled value when the parent ignores clearing', async () => {
    wrapper = await mountSuspended(defineComponent({
      render: () => h(DatePicker, {
        'name': 'date',
        'model-value': new CalendarDate(2024, 1, 15),
        'clearable': true,
      }),
    }))
    expect(wrapper.find('input[name="date"]').element.getAttribute('value')).toBe('2024-01-15')
    await wrapper.find('[aria-label="Clear"]').trigger('click')
    expect(wrapper.find('input[name="date"]').element.getAttribute('value')).toBe('2024-01-15')
  })

  it('submits one persistent native value and supports external form association', async () => {
    wrapper = await mountSuspended(defineComponent({
      render: () => h('form', { id: 'booking-form' }, [
        h(DatePicker, { name: 'date', form: 'booking-form', modelValue: new CalendarDate(2024, 1, 15) }),
      ]),
    }))
    const form = wrapper.find('form').element
    expect(new FormData(form).get('date')).toBe('2024-01-15')
  })

  it('does not submit a value while disabled, like a disabled native control', async () => {
    wrapper = await mountSuspended(defineComponent({
      render: () => h('form', {}, [
        h(DatePicker, { name: 'date', disabled: true, modelValue: new CalendarDate(2024, 1, 15) }),
      ]),
    }))
    expect(new FormData(wrapper.find('form').element).has('date')).toBe(false)
  })

  it('restores an uncontrolled default value on native form reset', async () => {
    wrapper = await mountSuspended(defineComponent({
      render: () => h('form', {}, [
        h(DatePicker, {
          name: 'date',
          defaultValue: new CalendarDate(2024, 1, 15),
          clearable: true,
        }),
      ]),
    }))
    const form = wrapper.find('form').element
    expect(new FormData(form).get('date')).toBe('2024-01-15')
    await wrapper.find('[aria-label="Clear"]').trigger('click')
    expect(new FormData(form).get('date')).toBe('')
    form.reset()
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(new FormData(form).get('date')).toBe('2024-01-15')
  })

  it('supports defaultOpen and lets a controlled parent veto closing', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { defaultOpen: true } })
    const uncontrolledTrigger = wrapper.find('button[aria-label="Date picker"]')
    expect(uncontrolledTrigger.attributes('aria-expanded')).toBe('true')
    wrapper.unmount()
    wrapper = undefined

    wrapper = await mountSuspended(DatePicker, { props: { open: true } })
    const controlledTrigger = wrapper.find('button[aria-label="Date picker"]')
    expect(controlledTrigger.attributes('aria-expanded')).toBe('true')
    await controlledTrigger.trigger('click')
    expect(wrapper.emitted('update:open')?.[0]).toEqual([false])
    expect(controlledTrigger.attributes('aria-expanded')).toBe('true')
  })

  it('passes a custom semantic role to trigger chrome', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { color: 'premium' as any } })
    expect(wrapper.find('[data-selaras-color="premium"]').exists()).toBe(true)
  })

  it('uses the active primary recipe for field focus without recoloring neutral calendar chrome', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15) } })

    expect(wrapper.find('[data-selaras-color="primary"]').exists()).toBe(true)
    expect(wrapper.html()).toContain('focus-within:ring-[var(--_selaras-color-focus)]')

    await openCalendar(wrapper)
    expect(dayButton('10').getAttribute('data-selaras-color')).toBe('neutral')
    expect(dayButton('15').getAttribute('data-selaras-color')).toBe('primary')
  })

  it('renders a day-number button for every day in the placeholder month', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15) } })
    await openCalendar(wrapper)

    // January 2024 has 31 days.
    const dayButtons = Array.from(document.body.querySelectorAll('td button')).filter(b => b.getAttribute('data-outside-view') === null)
    expect(dayButtons).toHaveLength(31)
  })

  it('emits update:modelValue with the clicked CalendarDate', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15) } })
    await openCalendar(wrapper)

    dayButton('10').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await new Promise(resolve => setTimeout(resolve, 50))

    const emitted = wrapper.emitted('update:modelValue')
    expect(emitted).toBeTruthy()
    const value = emitted!.at(-1)![0] as CalendarDate
    expect(value.toString()).toBe('2024-01-10')
  })

  it('keeps an explicitly controlled empty value parent-authoritative', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: undefined } })
    await openCalendar(wrapper)

    dayButton('10').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await new Promise(resolve => setTimeout(resolve, 50))

    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    expect(wrapper.find('input[type="hidden"]').element.value).toBe('')
  })

  it('navigates to the next month via the header button', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15) } })
    await openCalendar(wrapper)

    const headingText = () => document.body.querySelector('button[aria-label="Next month"]')?.parentElement?.textContent
    const before = headingText()

    document.body.querySelector<HTMLButtonElement>('button[aria-label="Next month"]')!
      .dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await new Promise(resolve => setTimeout(resolve, 50))

    expect(headingText()).not.toBe(before)
  })

  it('disables days outside a minValue/maxValue range', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: {
        modelValue: new CalendarDate(2024, 1, 15),
        minValue: new CalendarDate(2024, 1, 10),
        maxValue: new CalendarDate(2024, 1, 20),
      },
    })
    await openCalendar(wrapper)

    expect(dayButton('5').hasAttribute('disabled')).toBe(true)
    expect(dayButton('15').hasAttribute('disabled')).toBe(false)
  })

  it('marks (but does not block selecting) a date matched by isDateUnavailable', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: {
        modelValue: new CalendarDate(2024, 1, 15),
        isDateUnavailable: (date: { day: number }) => date.day === 12,
      },
    })
    await openCalendar(wrapper)

    const day12 = dayButton('12')
    expect(day12.getAttribute('data-unavailable')).toBe('')
    expect(day12.hasAttribute('disabled')).toBe(false)
  })

  it('shows a clear button only when clearable and a value is set, and clears on click', async () => {
    const withoutValue = await mountSuspended(DatePicker, { props: { clearable: true } })
    expect(withoutValue.find('button[aria-label="Clear"]').exists()).toBe(false)
    withoutValue.unmount()

    wrapper = await mountSuspended(DatePicker, { props: { clearable: true, modelValue: new CalendarDate(2024, 1, 15) } })
    const clearButton = wrapper.find('button[aria-label="Clear"]')
    expect(clearButton.exists()).toBe(true)
    await clearButton.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([undefined])
  })

  it('closes the popover after picking a date by default (closeOnSelect)', async () => {
    // Uncontrolled (no modelValue prop) - Reka's own internal state only
    // actually advances on click when the value isn't externally controlled
    // by a prop the test never re-feeds back down, same as any v-model
    // needs a consumer to complete the loop in real usage.
    wrapper = await mountSuspended(DatePicker, { props: { defaultPlaceholder: new CalendarDate(2024, 1, 15) } as any })
    await openCalendar(wrapper)
    expect(document.body.querySelectorAll('td button').length).toBeGreaterThan(0)

    dayButton('10').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await new Promise(resolve => setTimeout(resolve, 50))

    expect(document.body.querySelectorAll('td button').length).toBe(0)
  })

  it('button mode shows the placeholder message when empty and the formatted date once set', async () => {
    const empty = await mountSuspended(DatePicker, { props: { triggerMode: 'button' } })
    expect(empty.text()).toContain('Pick a date')
    empty.unmount()

    wrapper = await mountSuspended(DatePicker, { props: { triggerMode: 'button', modelValue: new CalendarDate(2024, 6, 15) } })
    expect(wrapper.text()).toContain('Jun 15, 2024')
  })

  it('button mode respects a custom format', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: {
        triggerMode: 'button',
        modelValue: new CalendarDate(2024, 6, 15),
        format: { year: 'numeric', month: '2-digit', day: '2-digit' },
      },
    })
    expect(wrapper.text()).toContain('06/15/2024')
  })

  it('button mode still opens the calendar and updates the value on day click', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { triggerMode: 'button', modelValue: new CalendarDate(2024, 1, 15) } })
    await wrapper.find('button').trigger('click')
    await new Promise(resolve => setTimeout(resolve, 50))

    dayButton('10').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await new Promise(resolve => setTimeout(resolve, 50))

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDate
    expect(value.toString()).toBe('2024-01-10')
  })

  it('range mode renders two segment groups separated by a dash', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { range: true } })
    expect(wrapper.text()).toContain('–')
  })

  it('range mode: first click sets only the start and keeps the popover open, second click completes the range and closes it', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { range: true, defaultPlaceholder: new CalendarDate(2024, 1, 1) } as any })
    await openRangeCalendar(wrapper)

    dayButton('10').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await new Promise(resolve => setTimeout(resolve, 50))

    let emitted = wrapper.emitted('update:modelValue')
    expect(emitted?.at(-1)?.[0]).toMatchObject({ start: expect.anything(), end: undefined })
    expect(document.body.querySelectorAll('td button').length).toBeGreaterThan(0)

    dayButton('20').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await new Promise(resolve => setTimeout(resolve, 50))

    emitted = wrapper.emitted('update:modelValue')
    const range = emitted?.at(-1)?.[0] as { start: CalendarDate, end: CalendarDate }
    expect(range.start.toString()).toBe('2024-01-10')
    expect(range.end.toString()).toBe('2024-01-20')
    expect(document.body.querySelectorAll('td button').length).toBe(0)
  })

  it('range mode keeps the connecting fill on the days between start and end once the range is fully committed', async () => {
    // Reka's own highlightedRange is deliberately null once both start and
    // end are set (it's a live hover-preview mechanism, not a persistent
    // "day is in range" flag) - regression test for the day this was found
    // to leave already-picked ranges with no connecting bar at all.
    wrapper = await mountSuspended(DatePicker, {
      props: {
        range: true,
        modelValue: { start: new CalendarDate(2024, 1, 10), end: new CalendarDate(2024, 1, 20) },
      },
    })
    await openRangeCalendar(wrapper)

    const middleDay = dayButton('15')
    expect(middleDay.className).toContain('bg-[var(--_selaras-color-subtle)]')
    expect(middleDay.getAttribute('data-selaras-color')).toBe('primary')

    const start = dayButton('10')
    const end = dayButton('20')
    expect(start.className).toContain('bg-[var(--_selaras-color-fill)]')
    expect(end.className).toContain('bg-[var(--_selaras-color-fill)]')
  })

  it('range mode disables days outside a minValue/maxValue range', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: {
        range: true,
        modelValue: { start: new CalendarDate(2024, 1, 15), end: new CalendarDate(2024, 1, 15) },
        minValue: new CalendarDate(2024, 1, 10),
        maxValue: new CalendarDate(2024, 1, 20),
      },
    })
    await openRangeCalendar(wrapper)

    expect(dayButton('5').hasAttribute('disabled')).toBe(true)
    expect(dayButton('15').hasAttribute('disabled')).toBe(false)
  })

  it('range mode clearable clears both ends', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: {
        range: true,
        clearable: true,
        modelValue: { start: new CalendarDate(2024, 1, 10), end: new CalendarDate(2024, 1, 20) },
      },
    })
    const clearButton = wrapper.find('button[aria-label="Clear"]')
    expect(clearButton.exists()).toBe(true)
    await clearButton.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([{ start: undefined, end: undefined }])
  })

  it('range mode button trigger shows a formatted range', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: {
        range: true,
        triggerMode: 'button',
        modelValue: { start: new CalendarDate(2024, 6, 15), end: new CalendarDate(2024, 6, 20) },
      },
    })
    expect(wrapper.text()).toContain('Jun 15')
    expect(wrapper.text()).toContain('20, 2024')
  })

  it('clicking the heading drills into a 12-button month view', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)

    await clickAndWait(document.body.querySelector('button[aria-label="Choose month"]')!)

    expect(document.body.querySelectorAll('td button').length).toBe(0)
    expect(viewGridButton('Jun')).toBeTruthy()
    expect(viewGridButton('Dec')).toBeTruthy()
  })

  it('clicking a month returns to date view on that month', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)
    await clickAndWait(document.body.querySelector('button[aria-label="Choose month"]')!)

    await clickAndWait(viewGridButton('Dec')!)

    expect(document.body.querySelectorAll('td button').length).toBeGreaterThan(0)
    expect(document.body.querySelector('button[aria-label="Choose month"]')?.textContent).toContain('December')
  })

  it('clicking the heading twice reaches a 12-button year view containing the current year', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)

    await clickAndWait(document.body.querySelector('button[aria-label="Choose month"]')!)
    await clickAndWait(document.body.querySelector('button[aria-label="Choose year"]')!)

    expect(document.body.querySelectorAll('td button').length).toBe(0)
    expect(viewGridButton('2024')).toBeTruthy()
  })

  it('clicking a year returns to month view on that year', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)
    await clickAndWait(document.body.querySelector('button[aria-label="Choose month"]')!)
    await clickAndWait(document.body.querySelector('button[aria-label="Choose year"]')!)

    const otherYear = viewGridButton('2030') ?? viewGridButton('2018')
    await clickAndWait(otherYear!)

    expect(viewGridButton('Jun')).toBeTruthy()
    expect(document.body.querySelector('button[aria-label="Choose year"]')?.textContent?.trim()).toBe(otherYear!.textContent!.trim())
  })

  it('minValue/maxValue disable out-of-range months and years in view mode', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: {
        modelValue: new CalendarDate(2024, 6, 15),
        minValue: new CalendarDate(2024, 3, 1),
        maxValue: new CalendarDate(2024, 9, 30),
      },
    })
    await openCalendar(wrapper)
    await clickAndWait(document.body.querySelector('button[aria-label="Choose month"]')!)

    expect(viewGridButton('Jan')?.hasAttribute('disabled')).toBe(true)
    expect(viewGridButton('Jun')?.hasAttribute('disabled')).toBe(false)
  })

  it('isMonthDisabled/isYearDisabled disable additional months/years, on top of whatever minValue/maxValue already disable', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: {
        modelValue: new CalendarDate(2024, 6, 15),
        minValue: new CalendarDate(2024, 3, 1),
        maxValue: new CalendarDate(2024, 9, 30),
        // Jun is in-range (per the test above) but should still be disabled
        // here since the custom function targets it specifically.
        isMonthDisabled: (date: DateValue) => date.month === 6,
      },
    })
    await openCalendar(wrapper)
    await clickAndWait(document.body.querySelector('button[aria-label="Choose month"]')!)

    expect(viewGridButton('Jun')?.hasAttribute('disabled')).toBe(true)
    // Jan stays disabled too - the custom function adds to the range check,
    // it doesn't replace it.
    expect(viewGridButton('Jan')?.hasAttribute('disabled')).toBe(true)
    expect(viewGridButton('Jul')?.hasAttribute('disabled')).toBe(false)
  })

  it('resets to date view after the popover closes and reopens', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)
    await clickAndWait(document.body.querySelector('button[aria-label="Choose month"]')!)
    expect(viewGridButton('Jun')).toBeTruthy()

    await openCalendar(wrapper) // toggles closed
    await openCalendar(wrapper) // reopen

    expect(document.body.querySelectorAll('td button').length).toBeGreaterThan(0)
  })

  it('range mode heading stays non-interactive (no drill-down)', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { range: true, modelValue: { start: new CalendarDate(2024, 1, 10), end: new CalendarDate(2024, 1, 20) } } })
    await openRangeCalendar(wrapper)

    expect(document.body.querySelector('button[aria-label="Choose month"]')).toBeFalsy()
  })

  it('granularity=month opens straight to the month grid - the day grid never renders', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { granularity: 'month', modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)

    expect(document.body.querySelectorAll('td button').length).toBe(0)
    expect(viewGridButton('Jun')).toBeTruthy()
  })

  it('granularity=month: selecting a month is terminal - it closes the popover and emits a day=1 value', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { granularity: 'month', modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)

    await clickAndWait(viewGridButton('Dec')!)

    expect(document.body.querySelectorAll('button').length).toBe(0)
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDate
    expect(value.toString()).toBe('2024-12-01')
  })

  it('granularity=year opens straight to the year grid', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { granularity: 'year', modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)

    expect(document.body.querySelectorAll('td button').length).toBe(0)
    expect(viewGridButton('2024')).toBeTruthy()
  })

  it('granularity=year: selecting a year is terminal - it closes the popover and emits a month=1/day=1 value', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { granularity: 'year', modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)

    const otherYear = viewGridButton('2030') ?? viewGridButton('2018')
    await clickAndWait(otherYear!)

    expect(document.body.querySelectorAll('button').length).toBe(0)
    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDate
    expect(value.month).toBe(1)
    expect(value.day).toBe(1)
  })

  it('granularity=month field-mode segments show only month and year, with no stray/doubled separator', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { granularity: 'month', modelValue: new CalendarDate(2024, 6, 15) } })

    const labels = wrapper.findAll('[role="spinbutton"]').map((w: DOMWrapper<Element>) => w.attributes('aria-label')?.trim().replace(',', ''))
    expect(labels).toEqual(['month', 'year'])

    const segmentText = wrapper.findAll('[data-reka-date-field-segment]').map((w: DOMWrapper<Element>) => w.text()).join('')
    expect(segmentText).toBe('6/2024')
  })

  it('granularity=year field-mode segments show only year, with no leftover separator', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { granularity: 'year', modelValue: new CalendarDate(2024, 6, 15) } })

    const labels = wrapper.findAll('[role="spinbutton"]').map((w: DOMWrapper<Element>) => w.attributes('aria-label')?.trim().replace(',', ''))
    expect(labels).toEqual(['year'])

    const segmentText = wrapper.findAll('[data-reka-date-field-segment]').map((w: DOMWrapper<Element>) => w.text()).join('')
    expect(segmentText).toBe('2024')
  })

  it('granularity=month formats the button-mode trigger as month + year', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'month', triggerMode: 'button', modelValue: new CalendarDate(2024, 6, 15) },
    })
    expect(wrapper.text()).toContain('June 2024')
  })

  it('day granularity (default) shows no time section', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 6, 15) } })
    await openCalendar(wrapper)
    expect(document.body.querySelector('input')).toBeFalsy()
  })

  it('granularity=minute shows hour and minute steppers alongside the day grid, in the locale\'s own hour cycle (12-hour for en-US)', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'minute', modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    await openCalendar(wrapper)

    expect(document.body.querySelectorAll('td button').length).toBeGreaterThan(0)
    const inputs = Array.from(document.body.querySelectorAll('input')) as HTMLInputElement[]
    expect(inputs).toHaveLength(2)
    // 14:30 in en-US's default 12-hour cycle displays as "02" (2 PM), not "14".
    expect(inputs[0]!.value).toBe('02')
    expect(inputs[1]!.value).toBe('30')
  })

  it('granularity=hour shows only an hour stepper, plus an AM/PM toggle under the default 12-hour locale', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'hour', modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    await openCalendar(wrapper)

    const inputs = Array.from(document.body.querySelectorAll('input')) as HTMLInputElement[]
    expect(inputs).toHaveLength(1)
    expect(inputs[0]!.value).toBe('02')
    const meridiemButton = Array.from(document.body.querySelectorAll('button')).find(b => b.textContent?.trim() === 'PM')
    expect(meridiemButton).toBeTruthy()
  })

  it('hourCycle="24" forces the stepper to 0-23 with no AM/PM toggle, even under a 12-hour locale', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'hour', hourCycle: 24, modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    await openCalendar(wrapper)

    const input = document.body.querySelector('input') as HTMLInputElement
    expect(input.value).toBe('14')
    const meridiemButton = Array.from(document.body.querySelectorAll('button')).find(b => b.textContent?.trim() === 'PM' || b.textContent?.trim() === 'AM')
    expect(meridiemButton).toBeFalsy()
  })

  it('hourCycle="12" forces a 12-hour stepper even under a 24-hour locale', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'hour', hourCycle: 12, locale: 'de-DE', modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    await openCalendar(wrapper)

    const input = document.body.querySelector('input') as HTMLInputElement
    expect(input.value).toBe('02')
  })

  it('toggling AM/PM changes the emitted hour by exactly 12 without changing the displayed hour', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'hour', modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    await openCalendar(wrapper)

    const meridiemButton = Array.from(document.body.querySelectorAll('button')).find(b => b.textContent?.trim() === 'PM')
    await clickAndWait(meridiemButton as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDateTime
    expect(value.hour).toBe(2)
    expect(document.body.querySelector('input')?.getAttribute('value')).not.toBe('14')
  })

  it('the hour stepper wraps past its boundary instead of getting stuck (12-hour clock: 12 -> 1)', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'hour', modelValue: new CalendarDateTime(2024, 6, 15, 0, 0) },
    })
    await openCalendar(wrapper)

    const input = document.body.querySelector('input') as HTMLInputElement
    expect(input.value).toBe('12') // midnight displays as 12 AM

    const increment = document.body.querySelector('button[aria-label="Increment"]')
    await clickAndWait(increment as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDateTime
    expect(value.hour).toBe(1) // wrapped past 12 to 1 AM, not stuck
  })

  it('granularity=minute field-mode segments include hour and minute alongside day/month/year', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'minute', modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    const labels = wrapper.findAll('[role="spinbutton"]').map((w: DOMWrapper<Element>) => w.attributes('aria-label')?.trim().replace(',', ''))
    expect(labels).toEqual(expect.arrayContaining(['day', 'month', 'year', 'hour', 'minute']))
  })

  it('clicking a day preserves an already-set time', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'minute', modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    await openCalendar(wrapper)

    await clickAndWait(dayButton('20'))

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDateTime
    expect(value.day).toBe(20)
    expect(value.hour).toBe(14)
    expect(value.minute).toBe(30)
  })

  it('adjusting the hour stepper commits a value without closing the popover', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'minute', modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    await openCalendar(wrapper)

    const hourIncrement = document.body.querySelectorAll('button[aria-label="Increment"]')[0]
    await clickAndWait(hourIncrement as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDateTime
    expect(value.hour).toBe(15)
    expect(value.day).toBe(15)
    expect(document.body.querySelectorAll('td button').length).toBeGreaterThan(0)
  })

  it('adjusting the time before any day is picked commits a value seeded from today', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { granularity: 'hour' } })
    await openCalendar(wrapper)

    const hourIncrement = document.body.querySelector('button[aria-label="Increment"]')
    await clickAndWait(hourIncrement as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDateTime
    expect(value).toBeTruthy()
    expect('hour' in value).toBe(true)
  })

  it('the Done button closes the popover', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'minute', modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    await openCalendar(wrapper)
    expect(document.body.querySelectorAll('td button').length).toBeGreaterThan(0)

    const doneButton = Array.from(document.body.querySelectorAll('button')).find(b => b.textContent?.trim() === 'Done')
    await clickAndWait(doneButton as HTMLElement)

    expect(document.body.querySelectorAll('td button').length).toBe(0)
  })

  it('closeOnSelect=false hides the Done button', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'minute', closeOnSelect: false, modelValue: new CalendarDateTime(2024, 6, 15, 14, 30) },
    })
    await openCalendar(wrapper)

    const doneButton = Array.from(document.body.querySelectorAll('button')).find(b => b.textContent?.trim() === 'Done')
    expect(doneButton).toBeUndefined()
  })

  it('incrementing the hour past 11 PM crosses into 12 AM (midnight), not stuck in the same meridiem', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'hour', modelValue: new CalendarDateTime(2024, 6, 15, 23, 0) },
    })
    await openCalendar(wrapper)

    const hourIncrement = document.body.querySelector('button[aria-label="Increment"]')
    await clickAndWait(hourIncrement as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDateTime
    expect(value.hour).toBe(0)
  })

  it('decrementing the hour past 12 AM crosses back into 11 PM the previous half', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'hour', modelValue: new CalendarDateTime(2024, 6, 15, 0, 0) },
    })
    await openCalendar(wrapper)

    const hourDecrement = document.body.querySelector('button[aria-label="Decrement"]')
    await clickAndWait(hourDecrement as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDateTime
    expect(value.hour).toBe(23)
  })

  it('incrementing the hour from 12 AM to 1 AM stays in the same half (no meridiem flip)', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'hour', modelValue: new CalendarDateTime(2024, 6, 15, 0, 0) },
    })
    await openCalendar(wrapper)

    const hourIncrement = document.body.querySelector('button[aria-label="Increment"]')
    await clickAndWait(hourIncrement as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDateTime
    expect(value.hour).toBe(1)
  })

  it('minuteStep controls the minute stepper click increment', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { granularity: 'minute', minuteStep: 15, modelValue: new CalendarDateTime(2024, 6, 15, 14, 0) },
    })
    await openCalendar(wrapper)

    const minuteIncrement = document.body.querySelectorAll('button[aria-label="Increment"]')[1]
    await clickAndWait(minuteIncrement as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as CalendarDateTime
    expect(value.minute).toBe(15)
  })

  it('timeOnly field mode renders only hour and minute segments - no day/month/year', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, modelValue: new Time(14, 30) } })
    const labels = wrapper.findAll('[role="spinbutton"]').map((w: DOMWrapper<Element>) => w.attributes('aria-label')?.trim().replace(',', ''))
    expect(labels).toEqual(expect.arrayContaining(['hour', 'minute']))
    expect(labels).not.toEqual(expect.arrayContaining(['day', 'month', 'year']))
  })

  it('timeOnly button mode shows the formatted time, or the placeholder message when empty', async () => {
    const empty = await mountSuspended(DatePicker, { props: { timeOnly: true, triggerMode: 'button' } })
    expect(empty.text()).toContain('Pick a time')
    empty.unmount()

    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, triggerMode: 'button', modelValue: new Time(14, 30) } })
    expect(wrapper.text()).toContain('2:30')
  })

  it('timeOnly opens a popover with only the time steppers - no day grid', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, modelValue: new Time(14, 30) } })
    await openTimePicker(wrapper)

    expect(document.body.querySelectorAll('td button').length).toBe(0)
    const inputs = Array.from(document.body.querySelectorAll('input')) as HTMLInputElement[]
    expect(inputs).toHaveLength(2)
    // The popover auto-focuses the hour input on open, so it shows its raw
    // editing value ("2") rather than the blurred, zero-padded display.
    expect(inputs[0]!.value).toBe('2')
    expect(inputs[1]!.value).toBe('30')
  })

  it('timeOnly granularity=hour shows only an hour stepper', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, granularity: 'hour', modelValue: new Time(14, 30) } })
    await openTimePicker(wrapper)

    const inputs = Array.from(document.body.querySelectorAll('input')) as HTMLInputElement[]
    expect(inputs).toHaveLength(1)
  })

  it('timeOnly adjusting the minute stepper commits a plain Time value without closing the popover', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, modelValue: new Time(14, 30) } })
    await openTimePicker(wrapper)

    const minuteIncrement = document.body.querySelectorAll('button[aria-label="Increment"]')[1]
    await clickAndWait(minuteIncrement as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Time
    expect(value).toBeInstanceOf(Time)
    expect(value.hour).toBe(14)
    expect(value.minute).toBe(31)
    expect(document.body.querySelector('button[aria-label="Increment"]')).toBeTruthy()
  })

  it('timeOnly adjusting the time before any value is set commits a Time seeded from the current time', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true } })
    await openTimePicker(wrapper)

    const hourIncrement = document.body.querySelector('button[aria-label="Increment"]')
    await clickAndWait(hourIncrement as HTMLElement)

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Time
    expect(value).toBeInstanceOf(Time)
  })

  it('timeOnly the Done button closes the popover', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, modelValue: new Time(14, 30) } })
    await openTimePicker(wrapper)
    expect(document.body.querySelector('input')).toBeTruthy()

    const doneButton = Array.from(document.body.querySelectorAll('button')).find(b => b.textContent?.trim() === 'Done')
    await clickAndWait(doneButton as HTMLElement)

    expect(document.body.querySelector('input')).toBeFalsy()
  })

  it('timeOnly closeOnSelect=false hides the Done button', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, closeOnSelect: false, modelValue: new Time(14, 30) } })
    await openTimePicker(wrapper)

    const doneButton = Array.from(document.body.querySelectorAll('button')).find(b => b.textContent?.trim() === 'Done')
    expect(doneButton).toBeUndefined()
  })

  it('timeOnly clearable clears the value', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, clearable: true, modelValue: new Time(14, 30) } })
    const clearButton = wrapper.find('button[aria-label="Clear"]')
    expect(clearButton.exists()).toBe(true)
    await clearButton.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([undefined])
  })

  it('the day slot replaces a cell\'s content, scoped with its date/dayValue/selected/disabled', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { modelValue: new CalendarDate(2024, 1, 15) },
      slots: { day: '<template #day="{ dayValue }">[{{ dayValue }}]</template>' },
    })
    await openCalendar(wrapper)

    expect(dayButton('[10]')).toBeTruthy()
    expect(dayButton('10')).toBeFalsy()
  })

  it('falls back to the plain day number when the day slot is unset', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15) } })
    await openCalendar(wrapper)

    expect(dayButton('10')).toBeTruthy()
  })

  it('the clear-icon slot replaces the clear button\'s default icon', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { clearable: true, modelValue: new CalendarDate(2024, 1, 15) },
      slots: { 'clear-icon': '<span class="my-clear-icon">x</span>' },
    })

    const clearButton = wrapper.find('button[aria-label="Clear"]')
    expect(clearButton.find('.my-clear-icon').exists()).toBe(true)
    expect(clearButton.find('.iconify').exists()).toBe(false)
  })

  it('the footer slot renders custom content below the calendar', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { modelValue: new CalendarDate(2024, 1, 15) },
      slots: { footer: '<div class="my-footer">Custom footer</div>' },
    })
    await openCalendar(wrapper)

    expect(document.body.querySelector('.my-footer')?.textContent).toBe('Custom footer')
  })

  it('the trigger-icon slot replaces the field-mode trigger button\'s default icon', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { modelValue: new CalendarDate(2024, 1, 15) },
      slots: { 'trigger-icon': '<span class="my-trigger-icon">*</span>' },
    })

    const triggerButton = wrapper.find('button[aria-label="Date picker"]')
    expect(triggerButton.find('.my-trigger-icon').exists()).toBe(true)
    expect(triggerButton.find('.iconify').exists()).toBe(false)
  })

  it('the trigger-icon slot also replaces button-mode\'s trailing icon', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { triggerMode: 'button', modelValue: new CalendarDate(2024, 1, 15) },
      slots: { 'trigger-icon': '<span class="my-trigger-icon">*</span>' },
    })

    expect(wrapper.find('.my-trigger-icon').exists()).toBe(true)
    expect(wrapper.find('.iconify').exists()).toBe(false)
  })

  it('forwards readonly onto the active root, in single, range, and timeOnly modes', async () => {
    const single = await mountSuspended(DatePicker, {
      props: { modelValue: new CalendarDate(2024, 1, 15), readonly: true },
    })
    expect(single.find('[data-readonly]').exists()).toBe(true)
    single.unmount()

    const range = await mountSuspended(DatePicker, { props: { range: true, readonly: true } })
    expect(range.find('[data-readonly]').exists()).toBe(true)
    range.unmount()

    const timeOnly = await mountSuspended(DatePicker, { props: { timeOnly: true, readonly: true } })
    expect(timeOnly.find('[data-readonly]').exists()).toBe(true)
  })

  it('preventDeselect keeps the only selected day selected when clicked again', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { modelValue: new CalendarDate(2024, 1, 15), preventDeselect: true },
    })
    await openCalendar(wrapper)

    dayButton('15').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await new Promise(resolve => setTimeout(resolve, 50))

    // no state change, so no event at all - unlike the no-preventDeselect
    // case below, which does fire (with undefined) to clear the selection.
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('without preventDeselect, clicking the only selected day clears it', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { modelValue: new CalendarDate(2024, 1, 15) },
    })
    await openCalendar(wrapper)

    dayButton('15').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
    await new Promise(resolve => setTimeout(resolve, 50))

    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([undefined])
  })

  it('applies color to unselected days and activeColor to the selected day', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: {
        modelValue: new CalendarDate(2024, 1, 15),
        color: 'primary',
        activeColor: 'danger',
      },
    })
    await openCalendar(wrapper)

    expect(dayButton('10').getAttribute('data-selaras-color')).toBe('primary')
    expect(dayButton('10').className).toContain('text-[var(--_selaras-color-text)]')
    expect(dayButton('15').getAttribute('data-selaras-color')).toBe('danger')
    expect(dayButton('15').className).toContain('bg-[var(--_selaras-color-fill)]')
  })

  it('applies color to chrome (nav arrows) regardless of selection', async () => {
    wrapper = await mountSuspended(DatePicker, {
      props: { modelValue: new CalendarDate(2024, 1, 15), color: 'danger' },
    })
    await openCalendar(wrapper)

    const nextButton = document.body.querySelector('button[aria-label="Next month"]')!
    expect(nextButton.getAttribute('data-selaras-color')).toBe('danger')
    expect(nextButton.className).toContain('text-[var(--_selaras-color-text)]')
  })

  it('renders no arrow element by default', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15) } })
    await openCalendar(wrapper)

    expect(document.body.querySelector('.fill-\\[var\\(--selaras-resolved-surface-default\\)\\]')).toBeFalsy()
  })

  it('arrow renders the pointer triangle - single date mode', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15), arrow: { width: 16, height: 8, rounded: true, padding: 12 } } })
    await openCalendar(wrapper)

    const arrow = document.body.querySelector('.fill-\\[var\\(--selaras-resolved-surface-default\\)\\]')
    expect(arrow?.getAttribute('width')).toBe('16')
    expect(arrow?.getAttribute('height')).toBe('8')
  })

  it('arrow renders the pointer triangle - range mode', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { range: true, arrow: true } })
    await openRangeCalendar(wrapper)

    expect(document.body.querySelector('.fill-\\[var\\(--selaras-resolved-surface-default\\)\\]')).toBeTruthy()
  })

  it('arrow renders the pointer triangle - timeOnly mode', async () => {
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, arrow: true } })
    await openTimePicker(wrapper)

    expect(document.body.querySelector('.fill-\\[var\\(--selaras-resolved-surface-default\\)\\]')).toBeTruthy()
  })
})

// window.matchMedia isn't simulated in this test environment (it never
// matches a real viewport size), so useIsMobile's underlying query is
// stubbed directly here to exercise both branches deterministically -
// same helper as select.test.ts's own identical need.
function mockMatchMedia(matches: boolean) {
  const original = window.matchMedia
  window.matchMedia = ((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia
  return () => {
    window.matchMedia = original
  }
}

// DatePickerContent/DateRangePickerContent/timeOnly's own PopoverContent
// are themselves thin wrappers around Reka's generic PopoverContent (see
// DatePicker.vue's own comment on this), which - like Modal's own
// DialogContent - resolves to role="dialog" too, so that role alone can't
// tell the two apart the way it could for Select's own combobox popover.
// Modal's sibling backdrop overlay has no popover equivalent, so its open
// state is the discriminator, independently of the configured scrim color.
function hasModalOverlay() {
  return [...document.body.querySelectorAll('[role="dialog"]')]
    .some(dialog => dialog.previousElementSibling?.getAttribute('data-state') === 'open')
}

describe('datePicker (adaptive)', () => {
  it('adaptive unset (default false): still the anchored popover even on a mobile-matching viewport', async () => {
    const restore = mockMatchMedia(true)
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15) } })
    await openCalendar(wrapper)

    expect(hasModalOverlay()).toBe(false)
    expect(document.body.querySelectorAll('td button').length).toBeGreaterThan(0)

    restore()
  })

  it('adaptive=true, plain mode, mobile viewport: renders a Modal, and picking a day still updates modelValue', async () => {
    const restore = mockMatchMedia(true)
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15), adaptive: true } })
    await openCalendar(wrapper)

    expect(hasModalOverlay()).toBe(true)
    expect(document.body.querySelectorAll('td button').length).toBeGreaterThan(0)

    await clickAndWait(dayButton('20'))

    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual(new CalendarDate(2024, 1, 20))

    restore()
  })

  it('adaptive=true, range mode, mobile viewport: renders a Modal, and picking start+end still updates modelValue', async () => {
    const restore = mockMatchMedia(true)
    wrapper = await mountSuspended(DatePicker, { props: { range: true, defaultPlaceholder: new CalendarDate(2024, 1, 1), adaptive: true } as any })
    await openRangeCalendar(wrapper)

    expect(hasModalOverlay()).toBe(true)

    // clickAndWait alone isn't enough for a *second* click to register
    // here - unlike a real browser, dispatching a synthetic click doesn't
    // itself transfer focus to the clicked button, and Reka's own
    // in-progress-range tracking needs focus to have moved to the first
    // pick before the second click can complete the range. On the
    // desktop path this goes unnoticed because DatePickerContent's own
    // openAutoFocus (handleCalendarInitialFocus, intentionally not carried
    // over to the adaptive path - see DatePicker.vue's own comment on
    // why) already happens to focus a day cell when it opens; the mobile
    // Modal's own generic autofocus lands on the first tabbable element
    // (the "Previous month" button) instead, so this test has to do
    // explicitly what a real click already does for free.
    dayButton('10').focus()
    await clickAndWait(dayButton('10'))
    dayButton('20').focus()
    await clickAndWait(dayButton('20'))

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as { start: CalendarDate, end: CalendarDate }
    expect(value.start.day).toBe(10)
    expect(value.end.day).toBe(20)

    restore()
  })

  it('adaptive=true, timeOnly mode, mobile viewport: renders a Modal containing the time stepper', async () => {
    const restore = mockMatchMedia(true)
    wrapper = await mountSuspended(DatePicker, { props: { timeOnly: true, adaptive: true, ui: { timeSectionStandalone: { 'data-time-section': 'adaptive' } } } })
    await openTimePicker(wrapper)

    expect(hasModalOverlay()).toBe(true)
    expect(document.body.textContent).toContain('Done')

    const timeSection = document.body.querySelector('[data-time-section="adaptive"]')!
    expect(timeSection).toBeTruthy()
    expect(timeSection.classList.contains('border-t')).toBe(false)
    restore()
  })

  it('adaptive=true: the modal content uses the same rounded-md as the desktop popover\'s own content, not Modal\'s own larger default', async () => {
    const restore = mockMatchMedia(true)
    wrapper = await mountSuspended(DatePicker, { props: { modelValue: new CalendarDate(2024, 1, 15), adaptive: true } })
    await openCalendar(wrapper)

    const dialog = document.body.querySelector('[role=dialog]')
    expect(dialog?.classList.contains('rounded-[var(--selaras-resolved-radius-md)]')).toBe(true)
    expect(dialog?.classList.contains('rounded-[var(--selaras-resolved-radius-lg)]')).toBe(false)

    restore()
  })
})

describe('datePicker time section boundaries', () => {
  it.each(['field', 'button'] as const)('has no calendar divider in time-only %s mode', async (triggerMode) => {
    wrapper = await mountSuspended(DatePicker, { props: {
      timeOnly: true,
      triggerMode,
      modelValue: new Time(14, 30),
      ui: { timeSectionStandalone: { 'data-time-section': 'standalone' } },
    } })
    if (triggerMode === 'button') {
      await wrapper.find('button').trigger('click')
      await new Promise(resolve => setTimeout(resolve, 50))
    }
    else {
      await openTimePicker(wrapper)
    }
    const section = document.body.querySelector('[data-time-section="standalone"]')!
    expect(section).toBeTruthy()
    expect(section.classList.contains('border-t')).toBe(false)
    expect(section.classList.contains('mt-3')).toBe(false)
    expect(section.classList.contains('pt-3')).toBe(false)
  })

  it('retains the divider below the date-time calendar', async () => {
    wrapper = await mountSuspended(DatePicker, { props: {
      granularity: 'minute',
      modelValue: new CalendarDateTime(2024, 1, 1, 14, 30),
      ui: { timeSection: { 'data-time-section': 'calendar' } },
    } })
    await openCalendar(wrapper)
    expect(document.body.querySelector('[data-time-section="calendar"]')?.classList.contains('border-t')).toBe(true)
  })
})
