"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function getPageNumbers(currentPage, totalPages, delta = 1) {
  if (totalPages <= 1) return [1]

  const range = []
  const rangeWithDots = []

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - delta && i <= currentPage + delta)
    ) {
      range.push(i)
    }
  }

  let l = null
  for (let i of range) {
    if (l !== null) {
      if (i - l === 2) {
        rangeWithDots.push(l + 1)
      } else if (i - l !== 1) {
        rangeWithDots.push("...")
      }
    }
    rangeWithDots.push(i)
    l = i
  }

  return rangeWithDots
}

export default function PaginationCustom({
  currentPage = 1,
  totalPages = 1,
  pageSize = 20,
  totalItems = 0,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
  className,
  labels = {},
  showItemRange = false,
}) {
  const showLabel = labels.show || "Show"
  const perPageLabel = labels.perPage || "per page"

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const endItem = Math.min(currentPage * pageSize, totalItems)

  const pageNumbers = getPageNumbers(currentPage, totalPages)

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 border-t py-3 sm:gap-3",
        className
      )}
    >
      {/* Page Navigation Controls - Matches the design in the provided image */}
      <div className="flex shrink-0 items-center gap-1 sm:shrink sm:flex-wrap sm:gap-2">
        {/* Previous Page Button */}
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange && onPageChange(currentPage - 1)}
          className="inline-flex size-8 items-center justify-center rounded-md border border-input bg-card text-foreground shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-40 sm:size-9"
          aria-label="Previous page"
        >
          <ChevronLeft className="size-4 text-muted-foreground" />
        </button>

        {/* Page Number Buttons */}
        {pageNumbers.map((page, idx) => {
          if (page === "...") {
            return (
              <span
                key={`ellipsis-${idx}`}
                className="hidden size-9 items-center justify-center rounded-md border border-input bg-card text-xs text-muted-foreground select-none sm:inline-flex"
              >
                ...
              </span>
            )
          }

          const isCurrent = page === currentPage

          return (
            <button
              key={`page-${page}`}
              type="button"
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => onPageChange && onPageChange(Number(page))}
              className={cn(
                "h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-xs font-semibold shadow-xs transition-colors sm:inline-flex sm:h-9 sm:min-w-9 sm:px-2.5",
                isCurrent ? "inline-flex" : "hidden",
                isCurrent
                  ? "bg-primary text-primary-foreground border border-primary"
                  : "border border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {page}
            </button>
          )
        })}

        {/* Next Page Button */}
        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange && onPageChange(currentPage + 1)}
          className="inline-flex size-8 items-center justify-center rounded-md border border-input bg-card text-foreground shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-40 sm:size-9"
          aria-label="Next page"
        >
          <ChevronRight className="size-4 text-muted-foreground" />
        </button>
      </div>

      {/* Right Side Controls: Item count & Page Size Selector */}
      <div className="flex min-w-0 flex-wrap items-center justify-end gap-2 sm:gap-6">
        {showItemRange && totalItems > 0 && (
          <span className="text-xs text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{startItem}</span> to{" "}
            <span className="font-semibold text-foreground">{endItem}</span> of{" "}
            <span className="font-semibold text-foreground">{totalItems}</span> orders
          </span>
        )}

        <div className="flex min-w-0 items-center gap-1 text-[11px] leading-tight text-muted-foreground sm:gap-2 sm:text-xs">
          <span>{showLabel}</span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-input bg-card px-1.5 text-xs font-semibold text-foreground shadow-xs hover:bg-accent focus:outline-none focus:ring-1 focus:ring-ring sm:h-9 sm:gap-2 sm:px-2.5"
              >
                <span>{pageSize}</span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[5rem]">
              {pageSizeOptions.map((option) => (
                <DropdownMenuItem
                  key={option}
                  onClick={() => onPageSizeChange && onPageSizeChange(option)}
                  className={cn(
                    "cursor-pointer text-xs font-medium justify-between",
                    pageSize === option && "font-bold text-primary"
                  )}
                >
                  {option}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <span>{perPageLabel}</span>
        </div>
      </div>
    </div>
  )
}

const PAGE_SIZES = [10, 20, 50, 100]

export function PaginationCustomUsers({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  itemLabel = "items",
  className,
}) {
  const from = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const to = Math.min(currentPage * pageSize, totalItems)
  const sizes = PAGE_SIZES.includes(pageSize) ? PAGE_SIZES : [...PAGE_SIZES, pageSize].sort((a, b) => a - b)

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground",
        className,
      )}
    >
      <p aria-live="polite">
        Showing {from}–{to} of {totalItems} {itemLabel}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2">
          <span>Rows per page</span>
          <span className="relative">
            <select
              value={pageSize}
              onChange={(event) => onPageSizeChange(Number(event.target.value))}
              className="h-9 appearance-none rounded-md border bg-background pl-3 pr-8 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2" />
          </span>
        </label>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Previous page"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Next page"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
