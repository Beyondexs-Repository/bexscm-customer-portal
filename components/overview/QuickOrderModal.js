"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function QuickOrderModal({ entries, children }) {
  const t = useTranslations("quickOrderGuide")
  const [open, setOpen] = useState(false)
  /* Order guide filters
  const [filter, setFilter] = useState("all")
  const groups = new Map()

  for (const entry of entries) {
    const id = String(entry.guideId ?? entry.id)
    if (!groups.has(id)) {
      groups.set(id, { id, name: entry.guideName || entry.name, items: [] })
    }
    groups.get(id).items.push(entry)
  }

  const active = groups.get(filter) ?? { id: "all", items: entries }
  const filters = [{ id: "all", name: t("all"), items: entries }, ...groups.values()]
  */

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" aria-label={t("openGuidesAria")}>
          {t("viewAll")}
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent className="flex h-[85dvh] max-h-[52rem] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg">
        <DialogHeader className="gap-1 p-4 pr-12">
          <DialogTitle>{t("title")} ({entries.length})</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>
        {/* <div className="my-3 flex max-h-[20dvh] shrink-0 flex-wrap gap-2 overflow-y-auto px-4">
          {filters.map(({ id, name, items }) => (
            <Button
              key={id}
              type="button"
              size="sm"
              variant={active.id === id ? "default" : "outline"}
              aria-pressed={active.id === id}
              className="max-w-full rounded-full text-xs"
              onClick={() => setFilter(id)}
            >
              <span className="truncate">{name}</span>
              <span className="tabular-nums">({items.length})</span>
            </Button>
          ))}
        </div>
        <div key={active.id} className="flex min-h-0 flex-1 flex-col border-t">
          {children(active.items)}
        </div> */}
        <div className="flex min-h-0 flex-1 flex-col border-t">
          {children(entries, () => setOpen(false))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
