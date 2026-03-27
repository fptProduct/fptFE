import React, { type ReactNode } from "react"
import { cn } from "../../lib/utils"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet"

interface AppSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  headerChildren: ReactNode
  side?: "top" | "right" | "bottom" | "left"
  classNameHeader?: string
  classNameContent?: string
  hideDefaultCloseButton?: boolean
}

const AppSheet: React.FC<AppSheetProps> = ({
  open,
  onOpenChange,
  children,
  side = "bottom",
  classNameContent = "",
  classNameHeader = "",
  headerChildren,
  hideDefaultCloseButton = true,
}) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={side}
        hideCloseButton={hideDefaultCloseButton}
        className={cn('tw-h-[90vh] lg:tw-h-screen tw-z-[9999] lg:tw-rounded-l-[16px] tw-rounded-t-[16px] lg:tw-rounded-tr-none tw-w-full lg:tw-w-[811px] tw-border-none', classNameContent)}
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <SheetTitle className="sr-only" />

        <SheetHeader
          className={cn(
            "flex justify-between items-center py-[22px] px-6 border-b border-color-neutral-20",
            classNameHeader
          )}
        >
          {headerChildren}

          <div className="text-color-neutral-60">
            <img
              src="/src/assets/x-icon.svg"
              width={20}
              height={20}
              onClick={() => onOpenChange(false)}
              className="cursor-pointer"
              alt="close"
            />
          </div>
        </SheetHeader>

        {children}
      </SheetContent>
    </Sheet>
  )
}

export default AppSheet