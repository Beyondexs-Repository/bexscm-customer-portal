// "use client"

// import * as React from "react"
// import Link from "next/link"
// import { usePathname } from "next/navigation"

// import {
//   SidebarGroup,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   useSidebar,
// } from "@/components/ui/sidebar"

// export function NavMain({
//   items,
//   label,
// }: {
//   items: {
//     title: string
//     url: string
//     icon?: React.ReactNode
//     isActive?: boolean
//      badge?: number
//     items?: {
//       title: string
//       url: string
//     }[]
//   }[]
//   label?: string
// }) {
//   const pathname = usePathname()
//   const { isMobile, setOpenMobile } = useSidebar()

//   function handleNavClick(
//     event: React.MouseEvent<HTMLAnchorElement>,
//     isActive: boolean
//   ) {
//     if (isActive) {
//       event.preventDefault()
//     }

//     if (isMobile) {
//       setOpenMobile(false)
//     }
//   }

//   return (
//     <SidebarGroup>
//       {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
//       <SidebarMenu className="gap-1">
//         {items.map((item) => {
//           const isActive =
//             item.url === "/"
//               ? pathname === item.url
//               : pathname.startsWith(item.url)

//           return (
//             <SidebarMenuItem key={item.title}>
//               <SidebarMenuButton
//                 asChild
//                 isActive={isActive}
//                 tooltip={item.title}
//                 className="h-11 !py-2 text-sm data-[active=true]:[&>svg]:text-brand-orange"
//               >
//                 <Link
//                   href={item.url}
//                   aria-current={isActive ? "page" : undefined}
//                   onClick={(event) => handleNavClick(event, isActive)}
//                 >
//                   {item.icon}
//                   <span>{item.title}</span>
//                 </Link>
//               </SidebarMenuButton>
//             </SidebarMenuItem>
//           )
//         })}
//       </SidebarMenu>
//     </SidebarGroup>
//   )
// }
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

export function NavMain({
  items,
  label,
}: {
  items: {
    title: string
    url: string
    icon?: React.ReactNode
    isActive?: boolean
    badge?: number
    items?: {
      title: string
      url: string
    }[]
  }[]
  label?: string
}) {
  const pathname = usePathname()
  const { isMobile, setOpenMobile } = useSidebar()

  function handleNavClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    isActive: boolean
  ) {
    if (isActive) {
      event.preventDefault()
    }

    if (isMobile) {
      setOpenMobile(false)
    }
  }

  return (
    <SidebarGroup>
      {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
      <SidebarMenu className="gap-1">
        {items.map((item) => {
          const isActive =
            item.url === "/"
              ? pathname === item.url
              : pathname.startsWith(item.url)

          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={isActive}
                tooltip={item.title}
                className="h-11 !py-2 text-sm data-[active=true]:[&>svg]:text-brand-orange"
              >
                <Link
                  href={item.url}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(event) => handleNavClick(event, isActive)}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
              {!!item.badge && (
                <span
                  aria-label={`${item.badge} unread`}
                  className="pointer-events-none absolute right-3 top-1/2 z-10 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-full bg-brand-orange px-1 text-[11px] font-semibold text-white group-data-[collapsible=icon]:-right-1 group-data-[collapsible=icon]:-top-1 group-data-[collapsible=icon]:h-4 group-data-[collapsible=icon]:min-w-4 group-data-[collapsible=icon]:translate-y-0 group-data-[collapsible=icon]:text-[9px]"
                >
                  {item.badge > 99 ? "99+" : item.badge}
                </span>
              )}
            </SidebarMenuItem>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}