import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export type AdminSelectOption = {
  value: string
  label: string
  compactLabel?: string
  disabled?: boolean
}

type AdminSelectProps = {
  ariaLabel: string
  className?: string
  leadingIcon?: ReactNode
  onChange: (value: string) => void
  options: readonly AdminSelectOption[]
  value: string
}

export function AdminSelect({
  ariaLabel,
  className = 'w-full',
  leadingIcon,
  onChange,
  options,
  value,
}: AdminSelectProps) {
  const id = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])
  const typeahead = useRef('')
  const typeaheadTimer = useRef<number | undefined>(undefined)
  const selectedIndex = options.findIndex((option) => option.value === value)
  const [activeIndex, setActiveIndex] = useState(Math.max(selectedIndex, 0))
  const [open, setOpen] = useState(false)
  const [openAbove, setOpenAbove] = useState(false)

  useEffect(() => {
    if (!open) return
    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  useEffect(() => () => window.clearTimeout(typeaheadTimer.current), [])

  function firstEnabledIndex(): number {
    return options.findIndex((option) => !option.disabled)
  }

  function lastEnabledIndex(): number {
    for (let index = options.length - 1; index >= 0; index -= 1) {
      if (!options[index].disabled) return index
    }
    return -1
  }

  function focusOption(index: number) {
    if (index < 0) return
    setActiveIndex(index)
    optionRefs.current[index]?.focus()
  }

  function openList(index = selectedIndex) {
    const firstEnabled = firstEnabledIndex()
    if (firstEnabled < 0) return
    const initialIndex = index < 0 || options[index]?.disabled ? firstEnabled : index
    const bounds = rootRef.current?.getBoundingClientRect()
    const panelHeight = Math.min(options.filter((option) => !option.disabled).length * 44 + 12, 240)
    if (bounds) {
      const spaceBelow = window.innerHeight - bounds.bottom
      setOpenAbove(spaceBelow < panelHeight && bounds.top > spaceBelow)
    }
    setActiveIndex(initialIndex)
    setOpen(true)
    requestAnimationFrame(() => optionRefs.current[initialIndex]?.focus())
  }

  function moveFocus(index: number, direction: 1 | -1) {
    const enabled = options
      .map((option, optionIndex) => option.disabled ? -1 : optionIndex)
      .filter((optionIndex) => optionIndex >= 0)
    if (enabled.length === 0) return
    const currentPosition = enabled.indexOf(index)
    const nextPosition = (currentPosition + direction + enabled.length) % enabled.length
    focusOption(enabled[nextPosition])
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      if (event.key === 'Home') openList(firstEnabledIndex())
      else if (event.key === 'End') openList(lastEnabledIndex())
      else if (event.key === 'ArrowUp') openList(lastEnabledIndex())
      else openList()
    }
  }

  function handleOptionKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      moveFocus(index, event.key === 'ArrowDown' ? 1 : -1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusOption(firstEnabledIndex())
    } else if (event.key === 'End') {
      event.preventDefault()
      focusOption(lastEnabledIndex())
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      typeahead.current += event.key.toLocaleLowerCase()
      window.clearTimeout(typeaheadTimer.current)
      typeaheadTimer.current = window.setTimeout(() => { typeahead.current = '' }, 700)
      const startIndex = options.findIndex((option) => option.value === value)
      const orderedOptions = [...options.slice(startIndex + 1), ...options.slice(0, startIndex + 1)]
      const match = orderedOptions.find((option) =>
        !option.disabled && option.label.toLocaleLowerCase().startsWith(typeahead.current),
      )
      if (match) focusOption(options.indexOf(match))
    }
  }

  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : undefined

  return (
    <div
      ref={rootRef}
      className={`relative min-w-0 ${className}`}
      onBlur={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false)
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        onClick={() => open ? setOpen(false) : openList()}
        onKeyDown={handleTriggerKeyDown}
        disabled={options.length === 0}
        className="flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#111218]/85 px-3 py-2 text-left text-sm text-white shadow-inner shadow-black/20 backdrop-blur-xl transition hover:border-brand/55 hover:bg-[#1c1d26] focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="flex min-w-0 flex-1 items-center gap-2">
          {leadingIcon && <span className="shrink-0 text-white/45" aria-hidden="true">{leadingIcon}</span>}
          <span className="min-w-0 flex-1 truncate">
            <span className="sm:hidden">{selectedOption?.compactLabel ?? selectedOption?.label ?? 'No options available'}</span>
            <span className="hidden sm:inline">{selectedOption?.label ?? 'No options available'}</span>
          </span>
        </span>
        <ChevronDown size={16} aria-hidden="true" className={`shrink-0 text-white/45 transition-transform duration-200 ${open ? 'rotate-180 text-brand' : ''}`} />
      </button>
      <div
        id={`${id}-listbox`}
        role="listbox"
        aria-label={ariaLabel}
        aria-hidden={!open}
        className={`absolute inset-x-0 z-[60] max-h-60 overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#17181f]/95 p-1.5 shadow-[0_20px_60px_rgba(0,0,0,.6)] backdrop-blur-xl transition duration-150 ${openAbove ? 'bottom-full mb-2 origin-bottom' : 'top-full mt-2 origin-top'} ${open ? 'visible scale-100 opacity-100' : 'invisible pointer-events-none scale-[.98] opacity-0'}`}
      >
        {options.map((option, index) => {
          const selected = option.value === value
          const active = index === activeIndex
          return (
            <button
              key={option.value}
              ref={(element) => { optionRefs.current[index] = element }}
              type="button"
              role="option"
              aria-label={option.label}
              aria-selected={selected}
              disabled={option.disabled}
              tabIndex={open && active && !option.disabled ? 0 : -1}
              onFocus={() => setActiveIndex(index)}
              onKeyDown={(event) => handleOptionKeyDown(event, index)}
              onClick={() => {
                onChange(option.value)
                setOpen(false)
                triggerRef.current?.focus()
              }}
              className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 disabled:cursor-not-allowed disabled:opacity-40 ${active || selected ? 'bg-brand/15 text-white' : 'text-white/70 hover:bg-white/[.06] hover:text-white'}`}
            >
              <span className="min-w-0 flex-1 truncate">
                <span className="sm:hidden">{option.compactLabel ?? option.label}</span>
                <span className="hidden sm:inline">{option.label}</span>
              </span>
              {selected && <Check size={15} aria-hidden="true" className="shrink-0 text-brand" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
