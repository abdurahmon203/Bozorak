"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ShoppingBag, Store, LogOut, User, Home, Info, Phone } from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useUserStore } from "@/store/userStore"
import { useAuthStore } from "@/store/authStore"
import { authService } from "@/services/authService"
import { useToast } from "@/components/ui/use-toast"

export function Header() {
  const t = useTranslations('nav')
  const tc = useTranslations('common')
  const tp = useTranslations('auth.profile')
  const pathname = usePathname()
  const router = useRouter()
  const locale = pathname.split('/')[1] || 'en'
  const isAuthPage = pathname.includes('/login') || pathname.includes('/register') || pathname.includes('/forgot-password') || pathname.includes('/reset-password') || pathname.includes('/verify-email')
  const { user } = useUserStore()
  const { isAuthenticated, refreshToken, clearTokens } = useAuthStore()
  const { clearUser } = useUserStore()
  const { toast } = useToast()

  if (isAuthPage) return null

  const isSeller = isAuthenticated && user?.role === 'SELLER'

  const handleLogout = async () => {
    try {
      if (refreshToken) {
        await authService.logout(refreshToken)
      }
    } catch {
      // ignore logout API errors
    } finally {
      clearTokens()
      clearUser()
      toast({ title: tc('success'), description: tp('logout') })
      router.push(`/${locale}`)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`}>
            <div className="flex items-center gap-2 group">
              <div className="relative">
                <ShoppingBag className="h-7 w-7 text-primary transition-transform duration-300 group-hover:scale-110" />
                <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary animate-pulse" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Bozorak
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeSwitcher />
            <LanguageSwitcher />
            {isAuthenticated ? (
              <>
                <Link href={`/${locale}`}>
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex gap-1">
                    {t('home')}
                  </Button>
                </Link>
                <Link href={`/${locale}/about`}>
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex gap-1">
                    {t('about')}
                  </Button>
                </Link>
                <Link href={`/${locale}/contact`}>
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex gap-1">
                    {t('contact')}
                  </Button>
                </Link>
                {isSeller && (
                  <Link href={`/${locale}/seller/dashboard`}>
                    <Button variant="ghost" size="sm" className="hidden sm:inline-flex gap-1">
                      <Store className="h-4 w-4" />
                      {t('seller_dashboard')}
                    </Button>
                  </Link>
                )}
                <Link href={`/${locale}/profile`}>
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex gap-1">
                    <User className="h-4 w-4" />
                    {t('profile')}
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">{t('logout')}</span>
                </Button>
              </>
            ) : (
              <>
                <Link href={`/${locale}/login`}>
                  <Button variant="ghost" size="sm" className="hidden sm:inline-flex">{t('login')}</Button>
                </Link>
                <Link href={`/${locale}/register`}>
                  <Button size="sm">{t('register')}</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
