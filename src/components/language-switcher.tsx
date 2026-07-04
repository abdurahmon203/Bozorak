"use client"

import * as React from "react"
import { Globe } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"
import { LANGUAGES, Language } from "@/lib/constants"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function LanguageSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="h-9 w-9">
        <span className="sr-only">Select language</span>
      </Button>
    )
  }

  const currentLocale = pathname.split('/')[1] as Language || 'en'

  const handleLanguageChange = (newLocale: Language) => {
    const pathWithoutLocale = pathname.slice(pathname.indexOf('/', 1) + 1) || '/'
    router.push(`/${newLocale}${pathWithoutLocale}`)
  }

  return (
    <Select value={currentLocale} onValueChange={handleLanguageChange}>
      <SelectTrigger className="w-[120px] h-9 rounded-full border-0 bg-transparent hover:bg-accent hover:text-accent-foreground transition-colors [&>span]:line-clamp-1">
        <Globe className="h-4 w-4" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(LANGUAGES).map(([code, name]) => (
          <SelectItem key={code} value={code}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
