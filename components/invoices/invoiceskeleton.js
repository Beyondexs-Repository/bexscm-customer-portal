// import { Card, CardContent } from "@/components/ui/card"
// import { Skeleton } from "@/components/ui/skeleton"

// export function InvoiceValueSkeleton() {
//   return <Skeleton aria-hidden="true" className="mt-0.5 h-4 w-16 max-w-full sm:mt-1 sm:h-7 sm:w-24" />
// }

// const columnWidths = [
//   "w-20", "w-24", "w-12", "w-16", "w-10", "w-32",
//   "ml-auto w-8", "ml-auto w-12", "ml-auto w-16", "h-8 w-24",
// ]

// export function InvoiceRowsSkeleton({ rows = 10 }) {
//   return Array.from({ length: rows }, (_, row) => (
//     <tr key={row} aria-hidden="true">
//       {columnWidths.map((width, column) => (
//         <td key={column} className="px-4 py-4 first:px-6">
//           <Skeleton className={`h-4 ${width}`} />
//           {column === 5 && <Skeleton className="mt-2 h-3 w-20" />}
//         </td>
//       ))}
//     </tr>
//   ))
// }

// export function InvoicePaginationSkeleton() {
//   return (
//     <div aria-hidden="true" className="flex items-center justify-between gap-2 border-t px-4 py-3">
//       <Skeleton className="h-4 w-32" />
//       <Skeleton className="h-9 w-64" />
//     </div>
//   )
// }

// // Static export fallback until the client can read the URL filters.
// export default function InvoiceSkeleton() {
//   return (
//     <main aria-busy="true" className="space-y-4 p-2 sm:space-y-5 sm:p-4">
//       <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
//         {Array.from({ length: 4 }, (_, index) => (
//           <Card key={index} className="py-2.5 sm:py-4">
//             <CardContent className="flex items-center gap-1.5 px-2.5 sm:gap-3 sm:px-4">
//               <Skeleton className="size-7 shrink-0 sm:size-10" />
//               <div className="min-w-0">
//                 <Skeleton className="h-3 w-20 max-w-full sm:h-4" />
//                 <InvoiceValueSkeleton />
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//       <div className="@container">
//         <div className="grid grid-cols-2 gap-3 @min-[36rem]:grid-cols-4 @min-[55rem]:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))]">
//           {Array.from({ length: 5 }, (_, index) => (
//             <div key={index} className="grid gap-1.5 first:col-span-full @min-[55rem]:first:col-span-1">
//               <Skeleton className="h-4 w-20 max-w-full" />
//               <Skeleton className="h-9 w-full" />
//             </div>
//           ))}
//         </div>
//       </div>
//       <Card className="gap-0 py-0">
//         <Skeleton className="h-10 w-full rounded-none" />
//         <table aria-hidden="true" className="w-full min-w-[1100px]">
//           <tbody className="divide-y"><InvoiceRowsSkeleton /></tbody>
//         </table>
//         <InvoicePaginationSkeleton />
//       </Card>
//     </main>
//   )
// }
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function InvoiceValueSkeleton() {
  return <Skeleton aria-hidden="true" className="mt-0.5 h-4 w-16 max-w-full sm:mt-1 sm:h-7 sm:w-24" />
}

const columnWidths = [
  "w-20", "w-24", "w-12", "w-16", "w-10", "w-32",
  "ml-auto w-8", "ml-auto w-12", "ml-auto w-16", "h-8 w-24",
]

export function InvoiceRowsSkeleton({ rows = 10 }) {
  return Array.from({ length: rows }, (_, row) => (
    <tr key={row} aria-hidden="true">
      {columnWidths.map((width, column) => (
        <td key={column} className="px-4 py-4 first:px-6">
          <Skeleton className={`h-4 ${width}`} />
          {column === 5 && <Skeleton className="mt-2 h-3 w-20" />}
        </td>
      ))}
    </tr>
  ))
}

export function InvoicePaginationSkeleton() {
  return (
    <div aria-hidden="true" className="flex items-center justify-between gap-2 border-t px-4 py-3">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-9 w-64" />
    </div>
  )
}

// Static export fallback until the client can read the URL filters.
export default function InvoiceSkeleton() {
  return (
    <main aria-busy="true" className="space-y-4 p-2 sm:space-y-5 sm:p-4">
      <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Card key={index} className="py-2.5 sm:py-4">
            <CardContent className="flex items-center gap-1.5 px-2.5 sm:gap-3 sm:px-4">
              <Skeleton className="size-7 shrink-0 sm:size-10" />
              <div className="min-w-0">
                <Skeleton className="h-3 w-20 max-w-full sm:h-4" />
                <InvoiceValueSkeleton />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="@container">
        <div className="grid grid-cols-2 gap-3 @min-[36rem]:grid-cols-3 @min-[55rem]:grid-cols-[minmax(0,1fr)_repeat(3,10rem)]">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="grid gap-1.5 first:col-span-full @min-[55rem]:first:col-span-1 @min-[55rem]:first:max-w-md">
              <Skeleton className="h-4 w-20 max-w-full" />
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
        </div>
      </div>
      <Card className="gap-0 py-0">
        <Skeleton className="h-10 w-full rounded-none" />
        <table aria-hidden="true" className="w-full min-w-[1100px]">
          <tbody className="divide-y"><InvoiceRowsSkeleton /></tbody>
        </table>
        <InvoicePaginationSkeleton />
      </Card>
    </main>
  )
}
