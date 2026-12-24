
'use client'

import { useEffect, useRef, useState } from 'react'
import { getCountries, getCountryCallingCode } from 'libphonenumber-js'
import { BadgeCheck, Bell, Camera, ChevronDown, Languages, Mail, MessageCircle, Monitor, Moon, Pencil, Phone, Save, Settings, Sun, Truck, UserRound, X, Trash2 } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { useTheme } from '@/components/theme-provider'
import { localeLabels, locales, setLocalePreference } from '@/lib/i18n'
import { notificationPreferenceKeys, setNotificationPreference, useNotificationPreferences } from '@/lib/notification-preferences'
import { cn } from '@/lib/utils'

const roleMap = {
  O: 'Owner',
  D: 'Department Manager',
  T: 'Territory Manager',
  S: 'Store Manager',
  E: 'Employee',
}

const mobileCountries = getCountries().map((country) => ({
  country,
  code: `+${getCountryCallingCode(country)}`,
}))
const preferredCountryByCode = { '+1': 'US', '+44': 'GB', '+7': 'RU', '+61': 'AU' }
const themeIcons = { light: Sun, dark: Moon, system: Monitor }
const notificationIcons = { orderTracking: Truck, confirmation: BadgeCheck, newChatMessage: MessageCircle }
const panelClass = '@container gap-4 rounded-2xl ring-border'
const selectClass =
  'h-9 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

function getCountryForCode(code) {
  return preferredCountryByCode[code] || mobileCountries.find((item) => item.code === code)?.country || ''
}

function ProfileCardHeader({ icon: Icon, title, description, children }) {
  return (
    <CardHeader className="flex flex-row flex-wrap items-start gap-3">
      <div className="flex min-w-0 flex-1 basis-40 items-start gap-3">
        <span aria-hidden="true" className="icon-badge size-10 sm:size-11">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-semibold leading-snug tracking-tight">{title}</h2>
          <CardDescription className="text-xs sm:text-sm">{description}</CardDescription>
        </div>
      </div>
      {children}
    </CardHeader>
  )
}

export default function ProfilePage() {
  const t = useTranslations('profilePage')
  const tSidebar = useTranslations('sidebar')
  const locale = useLocale()
  const { theme, themes, setTheme } = useTheme()
  const currentTheme = themes.includes(theme) ? theme : 'system'
  const ThemeIcon = themeIcons[currentTheme]
  const notificationPreferences = useNotificationPreferences()
  const avatarInput = useRef(null)
  const avatarReader = useRef(null)

  const [name, setName] = useState('')
  const [emailID, setEmailID] = useState('')
  const [countryCode, setCountryCode] = useState('')
  const [mobileCountry, setMobileCountry] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [displayRole, setDisplayRole] = useState('')
  const [avatar, setAvatar] = useState('')
  const [avatarError, setAvatarError] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [isActive, setIsActive] = useState(null)

  const [originalProfile, setOriginalProfile] = useState({
    name: '',
    emailID: '',
    countryCode: '',
    mobileNumber: '',
  })

  useEffect(() => {
    const storedName = localStorage.getItem('name') || ''
    const storedEmail = localStorage.getItem('emailID') || ''
    const storedCountryCode = localStorage.getItem('countryCode') || ''
    const storedMobile = localStorage.getItem('mobileNumber') || ''
    const storedRole = (localStorage.getItem('roles') || '')
      .trim()
      .toUpperCase()
    const storedAvatar = localStorage.getItem('avatar') || ''
    const storedStatus = localStorage.getItem('isActive')
    setIsActive(storedStatus === 'true' ? true : storedStatus === 'false' ? false : null)

    setName(storedName)
    setEmailID(storedEmail)
    setCountryCode(storedCountryCode)
    setMobileCountry(getCountryForCode(storedCountryCode))
    setMobileNumber(storedMobile)
    setAvatar(storedAvatar)
    setDisplayRole(roleMap[storedRole] || '')

    setOriginalProfile({
      name: storedName,
      emailID: storedEmail,
      countryCode: storedCountryCode,
      mobileNumber: storedMobile,
    })
  }, [])

  const handleCancel = () => {
    setName(originalProfile.name)
    setEmailID(originalProfile.emailID)
    setCountryCode(originalProfile.countryCode)
    setMobileCountry(getCountryForCode(originalProfile.countryCode))
    setMobileNumber(originalProfile.mobileNumber)
    setIsEditing(false)
  }

  const handleSave = (event) => {
    event.preventDefault()
    if (!isEditing) return

    localStorage.setItem('name', name)
    localStorage.setItem('emailID', emailID)
    localStorage.setItem('countryCode', countryCode)
    localStorage.setItem('mobileNumber', mobileNumber)
    window.dispatchEvent(new Event('profile-updated'))

    setOriginalProfile({
      name,
      emailID,
      countryCode,
      mobileNumber,
    })

    setIsEditing(false)
  }

  const handleAvatarChange = (event) => {
    const file = event.currentTarget.files?.[0]
    if (!file) return
    event.currentTarget.value = ''
    avatarReader.current?.abort()
    avatarReader.current = null
    setAvatarError('')

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/svg+xml',
    ]

    if (!allowedTypes.includes(file.type)) {
      setAvatarError('invalidImage')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setAvatarError('imageTooLarge')
      return
    }

    const reader = new FileReader()
    avatarReader.current = reader

    reader.onload = () => {
      const result = String(reader.result || '')
      try {
        localStorage.setItem('avatar', result)
        setAvatar(result)
      } catch {
        setAvatarError('imageSaveError')
      }
    }
    reader.onerror = () => setAvatarError('imageSaveError')
    reader.readAsDataURL(file)
  }


  const handleAvatarRemove = () => {
  avatarReader.current?.abort()
  avatarReader.current = null
  localStorage.removeItem('avatar')
  setAvatar('')
  setAvatarError('')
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

  const inputClass = cn('h-9 pl-9', isEditing ? 'bg-background' : 'bg-muted/60')

  return (
    <main aria-label={t('title')} className="mx-auto w-full max-w-[76rem] space-y-4 px-4 py-5 sm:px-6 lg:w-[96%]">
      <Card className={panelClass}>
        <ProfileCardHeader
          icon={UserRound}
          title={t('accountDetails')}
          description={t('accountDetailsDescription')}
        >
          {isEditing ? (
            <div className="ml-auto flex flex-wrap justify-end gap-2">
              <Button type="button" variant="outline" onClick={handleCancel}>
                <X aria-hidden="true" className="size-4" />{t('cancel')}
              </Button>
              <Button type="submit" form="profile-details-form">
                <Save aria-hidden="true" className="size-4" />{t('save')}
              </Button>
            </div>
          ) : (
            <Button type="button" size="sm" variant="outline" className="ml-auto shrink-0 text-brand dark:text-blue-400" onClick={() => setIsEditing(true)}>
              <Pencil aria-hidden="true" className="size-3.5" />
              {t('edit')}
            </Button>
          )}
        </ProfileCardHeader>

        <CardContent className="grid items-center gap-5 @min-[42rem]:grid-cols-[minmax(9rem,1fr)_minmax(0,2.6fr)] @min-[42rem]:gap-8">
          <div className="flex min-w-0 flex-col items-center gap-1 text-center">
            <input ref={avatarInput} type="file" accept=".jpg,.jpeg,.png,.svg" className="hidden" onChange={handleAvatarChange} />
            <button
              type="button"
              aria-describedby="profile-avatar-hint"
              className="group grid justify-items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              onClick={() => avatarInput.current?.click()}
            >
              <span aria-hidden="true" className="relative">
                <Avatar className="size-24 ring-2 ring-border sm:size-26">
                  <AvatarImage src={avatar} alt="" />
                  <AvatarFallback className="bg-brand text-3xl font-semibold text-brand-foreground">{initials}</AvatarFallback>
                </Avatar>
                <span className="icon-badge absolute -right-2 -bottom-1 size-9 border shadow-sm group-hover:ring-2 group-hover:ring-brand/20">
                  <Camera className="size-4" />
                </span>
              </span>
              <span className="text-sm font-semibold text-brand group-hover:underline dark:text-blue-400">{t('uploadImage')}</span>
            </button>
            <p id="profile-avatar-hint" className="text-xs text-muted-foreground">{t('imageHint')}</p>
  {avatar && (
  <Button
    type="button"
    variant="ghost"
    size="sm"
    className="h-7 gap-1.5 px-2 text-xs font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
    onClick={handleAvatarRemove}
  >
    <Trash2 aria-hidden="true" className="size-3.5" />
    Remove
    {/* {t('removeImage')} */}
  </Button>
)}
            {avatarError && <p role="alert" className="text-xs text-destructive">{t(avatarError)}</p>}
            {(displayRole || isActive !== null) && (
              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 text-xs text-muted-foreground">
                {/* {displayRole && <span>{displayRole}</span>} */}
                {isActive !== null && (
                  <span className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true" className={cn('size-1.5 rounded-full', isActive ? 'bg-emerald-500' : 'bg-muted-foreground')} />
                    {t(isActive ? 'active' : 'inactive')}
                  </span>
                )}
              </div>
            )}
          </div>

          <form id="profile-details-form" className="grid min-w-0 gap-3" onSubmit={handleSave}>
            <div className="grid gap-1">
              <Label htmlFor="profile-name" className="text-xs">{t('name')}</Label>
              <div className="relative">
                <UserRound aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="profile-name" autoComplete="name" value={name} readOnly={!isEditing} onChange={(event) => setName(event.target.value)} className={inputClass} />
              </div>
            </div>

            <div className="grid gap-1">
              <Label htmlFor="profile-email" className="text-xs">{t('email')}</Label>
              <div className="relative">
                <Mail aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="profile-email" type="email" autoComplete="email" value={emailID} readOnly={!isEditing} onChange={(event) => setEmailID(event.target.value)} className={inputClass} />
              </div>
            </div>

            <div className="grid gap-1">
              <Label htmlFor="profile-phone" className="text-xs">{t('phone')}</Label>
              <div className="flex gap-2">
                <select
                  value={mobileCountry}
                  disabled={!isEditing}
                  onChange={(event) => {
                    const country = event.target.value
                    setMobileCountry(country)
                    setCountryCode(`+${getCountryCallingCode(country)}`)
                  }}
                  className={cn(selectClass, 'w-27 shrink-0 px-2 disabled:cursor-default')}
                  aria-label={t('countryCode')}
                >
                  <option value="" disabled>{countryCode || t('code')}</option>
                  {mobileCountries.map(({ country, code }) => (
                    <option key={country} value={country}>{country} {code}</option>
                  ))}
                </select>
                <div className="relative min-w-0 flex-1">
                  <Phone aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="profile-phone" type="tel" autoComplete="tel-national" value={mobileNumber} readOnly={!isEditing} onChange={(event) => setMobileNumber(event.target.value)} className={inputClass} />
                </div>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className={panelClass}>
        <ProfileCardHeader
          icon={Settings}
          title={t('preferences')}
          description={t('preferencesDescription')}
        />
        <CardContent className="grid gap-3 @min-[34rem]:ml-13 @min-[34rem]:grid-cols-2 @min-[34rem]:gap-6">
          <div className="grid gap-1">
            <Label htmlFor="profile-language" className="text-xs">{tSidebar('language')}</Label>
            <div className="relative">
              <Languages aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <select id="profile-language" value={locale} onChange={(event) => setLocalePreference(event.target.value)} className={cn(selectClass, 'pl-9')}>
                {locales.map((language) => <option key={language} value={language}>{localeLabels[language]}</option>)}
              </select>
            </div>
          </div>
          <div className="grid gap-1">
            <Label id="profile-theme-label" htmlFor="profile-theme" className="text-xs">{tSidebar('theme')}</Label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  id="profile-theme"
                  type="button"
                  aria-labelledby="profile-theme-label profile-theme-value"
                  className={cn(selectClass, 'flex items-center gap-2 text-left')}
                >
                  <ThemeIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                  <span id="profile-theme-value">{tSidebar(currentTheme)}</span>
                  <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent aria-labelledby="profile-theme-label">
                <DropdownMenuRadioGroup value={currentTheme} onValueChange={setTheme}>
                  {themes.map((value) => {
                    const Icon = themeIcons[value]

                    return (
                      <DropdownMenuRadioItem key={value} value={value}>
                        <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
                        {tSidebar(value)}
                      </DropdownMenuRadioItem>
                    )
                  })}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>
      <Card className={panelClass}>
        <ProfileCardHeader
          icon={Bell}
          title={t('notifications')}
          description={t('notificationsDescription')}
        />
        <CardContent className="grid gap-3 pt-3 @min-[45rem]:grid-cols-3">
          {notificationPreferenceKeys.map((key) => {
            const Icon = notificationIcons[key]
            const id = `notification-${key}`

            return (
              <div key={key} className="flex min-h-20 min-w-0 items-center gap-3 rounded-xl border bg-background px-3 py-3 @min-[56rem]:px-4">
                <span aria-hidden="true" className="icon-badge size-9">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <Label htmlFor={id} className="text-sm leading-snug">{t(`notificationTypes.${key}`)}</Label>
                  <p id={`${id}-description`} className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {t(`notificationTypeDescriptions.${key}`)}
                  </p>
                </div>
                <Switch
                  id={id}
                  aria-describedby={`${id}-description`}
                  checked={notificationPreferences[key]}
                  onCheckedChange={(checked) => setNotificationPreference(key, checked)}
                />
              </div>
            )
          })}
        </CardContent>
      </Card>
    </main>
  )
}
