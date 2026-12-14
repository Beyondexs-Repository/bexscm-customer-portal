// "use client"

// import Link from "next/link"
// import { useRouter } from "next/navigation"
// import { BadgeCheckIcon, ChevronsUpDownIcon, LogOutIcon } from "lucide-react"

// import { Avatar, AvatarFallback } from "@/components/ui/avatar"
// import { clearSession } from "@/lib/auth"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar"

// export function NavUser() {
//   const { isMobile } = useSidebar()
//   const router = useRouter()

//   function handleLogout() {
//     clearSession()
//     router.replace("/login")
//   }

//   return (
//     <SidebarMenu>
//       <SidebarMenuItem>
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <SidebarMenuButton size="lg">
//               <Avatar className="h-8 w-8 rounded-lg"><AvatarFallback className="rounded-lg">AC</AvatarFallback></Avatar>
//               <div className="grid flex-1 text-left text-sm leading-tight">
//                 <span className="truncate font-medium">Crate Inc</span>
//                 <span className="truncate text-xs text-muted-foreground">Frontend Preview</span>
//               </div>
//               <ChevronsUpDownIcon className="ml-auto size-4" />
//             </SidebarMenuButton>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent side={isMobile ? "bottom" : "right"} align="end" sideOffset={4}>
//             <DropdownMenuLabel>Crate Inc</DropdownMenuLabel>
//             <DropdownMenuSeparator />
//             <DropdownMenuGroup>
//               <DropdownMenuItem asChild><Link href="/profile"><BadgeCheckIcon />My Profile</Link></DropdownMenuItem>
//             </DropdownMenuGroup>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem onClick={handleLogout}>
//               <LogOutIcon />
//               Log out
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </SidebarMenuItem>
//     </SidebarMenu>
//   )
// }
"use client"

 import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import { BadgeCheckIcon, ChevronsUpDownIcon, LanguagesIcon, LogOutIcon, MoonIcon } from "lucide-react"
 
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useTheme } from "@/components/theme-provider"
import { clearSession } from "@/lib/auth"
import { localeLabels, locales, setLocalePreference } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar"
   const roleMap = {
    O: "Owner",
    D: "Department Manager",
    A: "Area Manager",
    T: "Territory Manager",
    S: "Store Manager",
    E: "Employee",
  };

export function AccountMenuPreferences() {
  const t = useTranslations("sidebar")
  const locale = useLocale()
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const languageName = localeLabels[locale]

  return (
    <DropdownMenuGroup className="space-y-0.5">
      <DropdownMenuSub>
        <div className="flex items-center gap-2 pl-2.5 pr-1 text-sm">
          <LanguagesIcon aria-hidden="true" className="size-4 shrink-0 text-brand" />
          <span className="min-w-0 flex-1">{t("language")}</span>
          <DropdownMenuSubTrigger
            aria-label={`${t("language")}: ${languageName}`}
            textValue={t("language")}
            className="min-h-8 shrink-0 cursor-pointer rounded-md px-2 text-xs text-muted-foreground hover:text-foreground focus:bg-transparent focus-visible:ring-2 focus-visible:ring-ring data-open:bg-transparent"
            onPointerMove={(event) => {
              if (event.pointerType === "mouse") event.preventDefault()
            }}
          >
            {languageName}
          </DropdownMenuSubTrigger>
        </div>
        <DropdownMenuPortal>
          <DropdownMenuSubContent className="min-w-36" sideOffset={4}>
            <DropdownMenuRadioGroup value={locale} onValueChange={setLocalePreference}>
              {locales.map((language) => (
                <DropdownMenuRadioItem key={language} value={language} className="cursor-pointer px-2 py-1.5 pr-8">
                  {localeLabels[language]}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuPortal>
      </DropdownMenuSub>

      <div className="flex items-center gap-2 pl-2.5 pr-1 text-sm">
        <MoonIcon aria-hidden="true" className="size-4 shrink-0 text-brand" />
        <span className="min-w-0 flex-1">{t("darkMode")}</span>
        <DropdownMenuCheckboxItem
          aria-label={t("darkMode")}
          textValue={t("darkMode")}
          className="grid h-8 w-10 shrink-0 cursor-pointer place-items-center p-0 focus:bg-transparent focus-visible:ring-2 focus-visible:ring-ring [&>[data-slot=dropdown-menu-checkbox-item-indicator]]:hidden"
          checked={isDark}
          onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
          onSelect={(event) => event.preventDefault()}
        >
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors",
              isDark ? "bg-primary" : "bg-muted-foreground/30",
            )}
          >
            <span className={cn("size-3 rounded-full bg-white shadow-xs transition-transform", isDark && "translate-x-3")} />
          </span>
        </DropdownMenuCheckboxItem>
      </div>
    </DropdownMenuGroup>
  )
}

export function NavUser() {


const [displayRole, setDisplayRole] = useState("Role not assigned")
const [name, setName] = useState('Bex SCM')

  const { isMobile } = useSidebar()
  const router = useRouter()
   useEffect(() => {
    const roleCode = (localStorage.getItem("roles") ?? "").trim().toUpperCase()
    setName(localStorage.getItem("name")?.trim() || "Bex SCM")
    console.log("roles from localStorage:", roleCode)
    setDisplayRole(roleMap[roleCode] || "Role not assigned")
  }, [])
  function handleLogout() {
    clearSession()
    router.replace("/login")
  }

  const initials =
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'U'
 
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              aria-label={`${name}, ${displayRole}`}
              className="h-14 gap-2.5 rounded-xl border border-sidebar-border bg-card px-2.5 shadow-xs group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:shadow-none"
            >
              <Avatar className="size-8 shrink-0 rounded-lg">
                <AvatarFallback className="rounded-lg bg-primary text-primary-foreground">{initials}</AvatarFallback>
              </Avatar>
              <div className="grid min-w-0 flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate font-medium">{name}</span>
                <span className="truncate text-xs text-muted-foreground">{displayRole}</span>
              </div>
              <ChevronsUpDownIcon aria-hidden="true" className="ml-auto size-4 text-brand group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent side={isMobile ? "bottom" : "right"} align="end" sideOffset={4} className="min-w-56 rounded-xl p-1.5">
            <DropdownMenuGroup>
              <DropdownMenuItem asChild className="cursor-pointer gap-2 px-2.5 py-2">
                <Link href="/profile"><BadgeCheckIcon className="text-brand" />Manage Profile</Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <AccountMenuPreferences />
            <DropdownMenuItem
              variant="destructive"
              className="mt-1.5 cursor-pointer gap-2 bg-destructive/4 px-2.5 py-2 data-[variant=destructive]:focus:bg-destructive/7 dark:data-[variant=destructive]:focus:bg-destructive/12"
              onClick={handleLogout}
            >
              <LogOutIcon className="text-destructive" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
