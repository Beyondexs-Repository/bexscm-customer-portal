// "use client"

// import { useEffect, useEffectEvent, useState } from "react"
// import { useTranslations } from "next-intl"
// import { ArrowDownWideNarrow, CalendarDays, ChevronDown, ListFilter, Package, Search, X } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import {
//   DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup,
//   DropdownMenuRadioItem, DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { dateRange, ranges, sorts, statuses, statusOptions, types } from "@/lib/order-history-filters"

// function FilterMenu({ label, icon: Icon, options, value, onChange }) {
//   const selected = options.find(([id]) => id === value)?.[1]
//   return (
//     <div className="grid min-w-0 gap-1.5">
//       <span className="flex items-center gap-1.5 text-xs font-semibold">
//         <Icon aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
//         {label}
//       </span>
//       <DropdownMenu>
//         <DropdownMenuTrigger asChild>
//           <Button variant="outline" className="h-9 w-full justify-between rounded-md px-2 text-xs font-semibold" aria-label={`${label}: ${selected}`}>
//             <span className="truncate">{selected}</span>
//             <ChevronDown className="size-4 text-muted-foreground" />
//           </Button>
//         </DropdownMenuTrigger>
//         <DropdownMenuContent align="start" className="max-h-80 min-w-56 overflow-y-auto">
//           <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
//             {options.map(([id, name]) => (
//               <DropdownMenuRadioItem key={id} value={id} className="cursor-pointer py-1.5 pl-2.5 leading-5">
//                 {name}
//               </DropdownMenuRadioItem>
//             ))}
//           </DropdownMenuRadioGroup>
//         </DropdownMenuContent>
//       </DropdownMenu>
//     </div>
//   )
// }

// function CustomDates({ from, to, onChange }) {
//   const t = useTranslations("orderFilters")
//   const [start, setStart] = useState(from)
//   const [end, setEnd] = useState(to)
//   const error = !start || !end ? t("missingDates") : start > end ? t("invalidDates") : ""
//   const apply = useEffectEvent(() => onChange({ from: start, to: end }))
//   useEffect(() => {
//     if (error || (start === from && end === to)) return
//     const timer = setTimeout(() => apply(), 400)
//     return () => clearTimeout(timer)
//   }, [start, end, from, to, error])

//   return (
//     <div className="mt-3 ml-auto grid max-w-sm grid-cols-2 gap-2">
//       <label className="grid min-w-0 gap-1 text-xs font-semibold">
//         {t("from")}
//         <Input type="date" className="h-9 min-w-0 px-2 text-xs md:text-xs" value={start} max={end || undefined}
//           onChange={(event) => setStart(event.target.value)} />
//       </label>
//       <label className="grid min-w-0 gap-1 text-xs font-semibold">
//         {t("to")}
//         <Input type="date" className="h-9 min-w-0 px-2 text-xs md:text-xs" value={end} min={start || undefined}
//           onChange={(event) => setEnd(event.target.value)} />
//       </label>
//       {error && <p role="alert" className="col-span-2 text-xs text-destructive">{error}</p>}
//     </div>
//   )
// }

// export default function OrderHistoryFilters({
//   filters, onChange, records, search, onSearch, placeholder, allowAllDates = false,
//   typeOptions, statusChoices, // optional [value, label] lists; other pages keep the defaults
// }) {
//   const t = useTranslations("orderFilters")
//   const orders = useTranslations("myOrders")
//   const update = (patch) => onChange({ ...filters, ...patch })
//   const options = (values, group) => values.map((value) => [value, t(`${group}.${value}`)])
//   const changeRange = (range) => {
//     if (range === "custom") {
//       update({ ...(filters.from ? filters : dateRange("7d")), range })
//     } else {
//       update(dateRange(range))
//     }
//   }

//   return (
//     <div className="@container">
//       <div className="grid grid-cols-2 items-end gap-3 @min-[36rem]:grid-cols-4 @min-[55rem]:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))]">
//         <div className="col-span-full grid min-w-0 gap-1.5 @min-[55rem]:col-span-1">
//           <label htmlFor="history-search" className="flex items-center gap-1.5 text-xs font-semibold">
//             <Search aria-hidden="true" className="size-3.5 text-muted-foreground" />
//             {orders("search")}
//           </label>
//           <div className="relative">
//             <Input id="history-search" value={search} onChange={(event) => onSearch(event.target.value)}
//               className="h-9 pr-8 text-xs md:text-xs" placeholder={placeholder} enterKeyHint="search" />
//             {search && (
//               <button type="button" aria-label={t("clearSearch")} onClick={() => onSearch("")}
//                 className="absolute inset-y-0 right-0 grid w-8 place-items-center text-muted-foreground hover:text-foreground">
//                 <X className="size-4" />
//               </button>
//             )}
//           </div>
//         </div>
//         <FilterMenu label={orders("orderType")} icon={Package} value={filters.type}
//           options={typeOptions ?? options(types, "types")} onChange={(type) => update({ type })} />
//         <FilterMenu label={t("orderStatus")} icon={ListFilter} value={filters.status}
//           options={statusChoices ?? [...options(statuses, "statuses"), ...statusOptions(records, filters.status)]}
//           onChange={(status) => update({ status })} />
//         <FilterMenu label={t("dateRange")} icon={CalendarDays} value={filters.range}
//           options={options(allowAllDates ? ["all", ...ranges] : ranges, "dates")} onChange={changeRange} />
//         <FilterMenu label={t("sortBy")} icon={ArrowDownWideNarrow} value={filters.sort}
//           options={options(sorts, "sorts")} onChange={(sort) => update({ sort })} />
//       </div>
//       {filters.range === "custom" && (
//         <CustomDates key={`${filters.from}:${filters.to}`} from={filters.from} to={filters.to} onChange={update} />
//       )}
//     </div>
//   )
// }
"use client"

import { useEffect, useEffectEvent, useState } from "react"
import { useTranslations } from "next-intl"
import { ArrowDownWideNarrow, CalendarDays, ChevronDown, ListFilter, Package, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup,
  DropdownMenuRadioItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { dateRange, ranges, sorts, statuses, statusOptions, types } from "@/lib/order-history-filters"

function FilterMenu({ label, icon: Icon, options, value, onChange }) {
  const selected = options.find(([id]) => id === value)?.[1]
  return (
    <div className="grid min-w-0 gap-1.5">
      <span className="flex items-center gap-1.5 text-xs font-semibold">
        <Icon aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
        {label}
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="h-9 w-full justify-between rounded-md px-2 text-xs font-semibold" aria-label={`${label}: ${selected}`}>
            <span className="truncate">{selected}</span>
            <ChevronDown className="size-4 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="max-h-80 min-w-56 overflow-y-auto">
          <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
            {options.map(([id, name]) => (
              <DropdownMenuRadioItem key={id} value={id} className="cursor-pointer py-1.5 pl-2.5 leading-5">
                {name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

function CustomDates({ from, to, onChange }) {
  const t = useTranslations("orderFilters")
  const [start, setStart] = useState(from)
  const [end, setEnd] = useState(to)
  const error = !start || !end ? t("missingDates") : start > end ? t("invalidDates") : ""
  const apply = useEffectEvent(() => onChange({ from: start, to: end }))
  useEffect(() => {
    if (error || (start === from && end === to)) return
    const timer = setTimeout(() => apply(), 400)
    return () => clearTimeout(timer)
  }, [start, end, from, to, error])

  return (
    <div className="mt-3 ml-auto grid max-w-sm grid-cols-2 gap-2">
      <label className="grid min-w-0 gap-1 text-xs font-semibold">
        {t("from")}
        <Input type="date" className="h-9 min-w-0 px-2 text-xs md:text-xs" value={start} max={end || undefined}
          onChange={(event) => setStart(event.target.value)} />
      </label>
      <label className="grid min-w-0 gap-1 text-xs font-semibold">
        {t("to")}
        <Input type="date" className="h-9 min-w-0 px-2 text-xs md:text-xs" value={end} min={start || undefined}
          onChange={(event) => setEnd(event.target.value)} />
      </label>
      {error && <p role="alert" className="col-span-2 text-xs text-destructive">{error}</p>}
    </div>
  )
}

export default function OrderHistoryFilters({
  filters, onChange, records, search, onSearch, placeholder, allowAllDates = false,
  typeOptions, statusChoices, // optional [value, label] lists; other pages keep the defaults
  hideType = false, // true hides the Order Type filter
  statusLabel, // optional caption; defaults to "Order Status"
}) {
  const t = useTranslations("orderFilters")
  const orders = useTranslations("myOrders")
  const update = (patch) => onChange({ ...filters, ...patch })
  const options = (values, group) => values.map((value) => [value, t(`${group}.${value}`)])
  const changeRange = (range) => {
    if (range === "custom") {
      update({ ...(filters.from ? filters : dateRange("7d")), range })
    } else {
      update(dateRange(range))
    }
  }

  return (
    <div className="@container">
      <div className={`grid grid-cols-2 items-end gap-3 ${hideType
        ? "@min-[36rem]:grid-cols-3 @min-[55rem]:grid-cols-[minmax(0,1fr)_repeat(3,10rem)]"
        : "@min-[36rem]:grid-cols-4 @min-[55rem]:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))]"}`}>
        <div className={`col-span-full grid min-w-0 gap-1.5 @min-[55rem]:col-span-1 ${hideType ? "@min-[55rem]:max-w-md" : ""}`}>
          <label htmlFor="history-search" className="flex items-center gap-1.5 text-xs font-semibold">
            <Search aria-hidden="true" className="size-3.5 text-muted-foreground" />
            {orders("search")}
          </label>
          <div className="relative">
            <Input id="history-search" value={search} onChange={(event) => onSearch(event.target.value)}
              className="h-9 pr-8 text-xs md:text-xs" placeholder={placeholder} enterKeyHint="search" />
            {search && (
              <button type="button" aria-label={t("clearSearch")} onClick={() => onSearch("")}
                className="absolute inset-y-0 right-0 grid w-8 place-items-center text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>
        {!hideType && (
          <FilterMenu label={orders("orderType")} icon={Package} value={filters.type}
            options={typeOptions ?? options(types, "types")} onChange={(type) => update({ type })} />
        )}
        <FilterMenu label={statusLabel ?? t("orderStatus")} icon={ListFilter} value={filters.status}
          options={statusChoices ?? [...options(statuses, "statuses"), ...statusOptions(records, filters.status)]}
          onChange={(status) => update({ status })} />
        <FilterMenu label={t("dateRange")} icon={CalendarDays} value={filters.range}
          options={options(allowAllDates ? ["all", ...ranges] : ranges, "dates")} onChange={changeRange} />
        <FilterMenu label={t("sortBy")} icon={ArrowDownWideNarrow} value={filters.sort}
          options={options(sorts, "sorts")} onChange={(sort) => update({ sort })} />
      </div>
      {filters.range === "custom" && (
        <CustomDates key={`${filters.from}:${filters.to}`} from={filters.from} to={filters.to} onChange={update} />
      )}
    </div>
  )
}
