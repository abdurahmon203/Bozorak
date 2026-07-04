"use client"

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { useUserStore } from '@/store/userStore'
import { useAuthStore } from '@/store/authStore'
import { PageLayout } from '@/components/layout/page-layout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  Store,
  Users,
  TrendingUp,
  Star,
  ArrowRight,
  BarChart3,
  ShoppingCart,
} from 'lucide-react'

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations('seller')
  const pathname = usePathname()
  const router = useRouter()
  const locale = pathname.split('/')[1] || 'en'
  const { user } = useUserStore()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push(`/${locale}/login`)
      return
    }
    if (user && user.role !== 'SELLER') {
      router.push(`/${locale}`)
    }
  }, [user, isAuthenticated, router, locale])

  if (!isAuthenticated || (user && user.role !== 'SELLER')) {
    return null
  }

  return (
    <PageLayout>
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </div>
    </PageLayout>
  )
}
