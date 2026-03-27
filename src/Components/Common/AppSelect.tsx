import { useEffect, useRef, useState } from "react"

import { cn } from "../../lib/utils"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"

interface SelectOption {
  label: string
  value: string
}

interface AppSelectProps {
  value: string
  onValueChange: (value: string) => void
  disabled?: boolean
  options: SelectOption[]
  classNameTrigger?: string
  classNameContent?: string
  placeholder?: string
}

function AppSelect({
  value,
  onValueChange,
  disabled = false,
  options,
  classNameTrigger = "",
  classNameContent = "",
  placeholder = "",
}: AppSelectProps) {
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const [contentWidth, setContentWidth] = useState<string | null>(null)

  const updateWidth = () => {
    if (!triggerRef.current) return
    setContentWidth(`${triggerRef.current.offsetWidth}px`)
  }

  const handleTriggerRef = (node: HTMLButtonElement | null) => {
    triggerRef.current = node
    if (node) updateWidth()
  }

  useEffect(() => {
    updateWidth()
    window.addEventListener("resize", updateWidth)
    return () => window.removeEventListener("resize", updateWidth)
  }, [value, options])

  return (
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger ref={handleTriggerRef} className={classNameTrigger}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent
        className={cn("!min-w-0", classNameContent)}
        position="popper"
        align="center"
        sideOffset={8}
        style={contentWidth ? { width: contentWidth, minWidth: contentWidth } : {}}
      >
        <SelectGroup>
          {options.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export default AppSelect
