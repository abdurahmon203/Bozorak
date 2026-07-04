"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShoppingBag } from "lucide-react"
import { useTranslations } from "next-intl"

export function Footer() {
  const t = useTranslations('home.footer')
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'en'

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag className="h-5 w-5 text-primary" />
              <span className="text-lg font-bold">Bozorak</span>
            </div>
            <p className="text-sm text-muted-foreground">{t('tagline')}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3 text-foreground">{t('company')}</h4>
            <ul className="space-y-2">
              <li><Link href={`/${locale}/about`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('about')}</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('careers')}</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('press')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3 text-foreground">{t('support')}</h4>
            <ul className="space-y-2">
              <li><Link href={`/${locale}/contact`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('contact')}</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('help')}</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('faq')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3 text-foreground">{t('legal')}</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('privacy')}</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('terms')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">{t('copyright')}</p>
        </div>
      </div>
    </footer>
  )
}
