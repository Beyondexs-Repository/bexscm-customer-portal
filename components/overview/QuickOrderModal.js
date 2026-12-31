"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { ChevronRight, Search, SearchX, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { formatProductPrice } from "@/lib/catalog-products"

export default function QuickOrderModal({ entries, canViewPrice = false, children }) {
  const t = useTranslations("quickOrderGuide")
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")

  // Every typed word must appear somewhere in the item's details, in any order
  const query = search.trim().toLowerCase()
  const terms = query.split(/\s+/)
  const filteredEntries = query
    ? entries.filter((entry) => {
        const text = [
          entry.name,
          entry.sku,
          entry.packSize,
          entry.brand,
          entry.unit,
          // hidden prices must not be searchable either
          canViewPrice && entry.price,
          canViewPrice && entry.sku && formatProductPrice(entry.price, entry.unit),
          entry.guideName,
        ]
          .filter((value) => value != null && value !== false)
          .join(" ")
          .toLowerCase()

        return terms.every((term) => text.includes(term))
      })
    : entries

  // Every close (X, Esc, outside click, "View" link) also clears the search
  function handleOpenChange(nextOpen) {
    setOpen(nextOpen)
    if (!nextOpen) setSearch("")
  }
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
    <Dialog open={open} onOpenChange={handleOpenChange}>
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
        <div className="relative shrink-0 px-4 pb-3">
          <Search className="pointer-events-none absolute top-2.5 left-7 size-4 text-muted-foreground" aria-hidden="true" />
          <input
            type="text"
            inputMode="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="h-9 w-full rounded-lg border bg-background pr-9 pl-9 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label={t("clearSearch")}
              className="absolute top-1.5 right-5.5 flex size-6 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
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
          {query && filteredEntries.length === 0 ? (
            <div role="status" className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center text-muted-foreground">
              <SearchX className="size-8" aria-hidden="true" />
              <p className="text-sm">{t("noResults")}</p>
            </div>
          ) : (
            children(filteredEntries, () => handleOpenChange(false))
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}