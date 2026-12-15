"use client"

import { useSyncExternalStore } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { ChevronRightIcon, LogOutIcon, MailIcon, PhoneIcon, SettingsIcon } from "lucide-react"
import { clearSession } from "@/lib/auth"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const roleMap = {
  O: "Owner",
  D: "Department Manager",
  A: "Area Manager",
  T: "Territory Manager",
  S: "Store Manager",
  E: "Employee",
}

function subscribeToStorage(onChange) {
  window.addEventListener("storage", onChange)
  window.addEventListener("profile-updated", onChange)
  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener("profile-updated", onChange)
  }
}

function useStoredValue(key) {
  return useSyncExternalStore(
    subscribeToStorage,
    () => {
      const value = localStorage.getItem(key)?.trim()
      return !value || value === "null" || value === "undefined" ? "" : value
    },
    () => "",
  )
}

export function NavUser({ initialProfile, className }) {
  const t = useTranslations("header")
  const router = useRouter()
  const storedName = useStoredValue("name")
  const storedEmail = useStoredValue("emailID")
  const email = initialProfile?.email || storedEmail
  const mobile = useStoredValue("mobileNumber")
  const countryCode = useStoredValue("countryCode").replace(/^\+/, "")
  const phone = mobile && countryCode && !mobile.startsWith("+") ? `+${countryCode} ${mobile}` : mobile
  const role = roleMap[useStoredValue("roles").toUpperCase()]
  const name = [initialProfile?.firstName, initialProfile?.lastName].filter(Boolean).join(" ") || storedName || "Bex SCM"
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()

  const renderAvatar = (expanded = false) => (
    <Avatar className={expanded ? "size-10 shadow-sm after:border-0" : "size-8 after:border-0 md:size-9"}>
      {initialProfile?.avatar && <AvatarImage src={initialProfile.avatar} alt="" />}
      <AvatarFallback className={`bg-brand text-brand-foreground ${expanded ? "text-sm font-medium" : "text-xs font-semibold"}`}>
        {initials}
      </AvatarFallback>
    </Avatar>
  )

  function handleLogout() {
    clearSession()
    router.replace("/login")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" className={className} aria-label={t("openProfileMenu")}>
          {renderAvatar()}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        collisionPadding={8}
        className="w-64 max-w-[calc(100vw-1rem)] rounded-xl p-0 shadow-lg ring-border"
      >
        <DropdownMenuLabel className="border-b p-0 text-foreground">
          <span className="relative isolate flex items-center gap-2.5 overflow-hidden bg-linear-to-br from-brand/15 to-brand/5 px-3.5 py-3 dark:from-brand/30 dark:to-brand/10">
            <span aria-hidden="true" className="absolute -top-16 -right-16 -z-10 size-36 rounded-full border-[18px] border-brand/5 ring-1 ring-brand/10" />
            {renderAvatar(true)}
            <span className="grid min-w-0 justify-items-start gap-1">
              <span className="text-sm leading-tight font-medium tracking-tight wrap-anywhere">{name}</span>
              {role && (
                <span className="rounded-full bg-background/80 px-1.5 py-0.5 text-[10px] font-normal text-blue-800 dark:text-blue-200">
                  {role}
                </span>
              )}
            </span>
          </span>
          {(email || phone) && (
            <span className="grid gap-2 px-4 py-2.5 text-xs font-normal text-foreground/85">
              {email && (
                <span className="flex items-center gap-2.5">
                  <MailIcon aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                  <span className="wrap-anywhere">{email}</span>
                </span>
              )}
              {phone && (
                <span className="flex items-center gap-2.5 tabular-nums">
                  <PhoneIcon aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                  <span className="wrap-anywhere">{phone}</span>
                </span>
              )}
            </span>
          )}
        </DropdownMenuLabel>
        <DropdownMenuItem asChild className="mx-1.5 mt-1.5 cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-xs font-normal focus:bg-brand/8">
          <Link href="/profile">
            <SettingsIcon className="size-3.5 text-brand" />
            {t("settings")}
            <ChevronRightIcon aria-hidden="true" className="ml-auto size-3.5 text-muted-foreground" />
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          className="mx-1.5 mb-1.5 cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-xs font-normal"
          onClick={handleLogout}
        >
          <LogOutIcon className="size-3.5" />
          {t("logOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
