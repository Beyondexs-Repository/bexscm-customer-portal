import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const orderGuideOptionClassName =
  "flex w-full items-start gap-3 rounded-md bg-muted/35 p-2 text-left text-sm transition-colors hover:bg-muted/60"

export function OrderGuideAccordionItem({ value, name, summary, children }) {
  return (
    <AccordionItem value={value} className="rounded-md border bg-background px-3">
      <AccordionTrigger className="py-3 hover:no-underline">
        <span className="grid min-w-0 gap-1">
          <span className="truncate font-semibold">{name}</span>
          <span className="text-xs text-muted-foreground">{summary}</span>
        </span>
      </AccordionTrigger>
      <AccordionContent className="pb-3">
        <div className="space-y-2">{children}</div>
      </AccordionContent>
    </AccordionItem>
  )
}
