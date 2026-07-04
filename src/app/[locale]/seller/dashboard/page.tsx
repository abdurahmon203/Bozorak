"use client"

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/skeletons'
import { storeService, Store } from '@/services/storeService'
import Link from 'next/link'
import {
  Store as StoreIcon,
  Users,
  TrendingUp,
  Star,
  ArrowRight,
  BarChart3,
  Plus,
  Eye,
  Package,
  MessageSquare,
} from 'lucide-react'

export default function SellerDashboard() {
  const t = useTranslations('seller.dashboard')
  const tc = useTranslations('common')
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'en'

  const [stores, setStores] = useState<Store[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const data = await storeService.getMyStores()
        setStores(Array.isArray(data) ? data : [])
      } catch {
        setStores([])
      } finally {
        setLoading(false)
      }
    }
    fetchStores()
  }, [])

  const totalFollowers = stores.reduce((sum, store) => sum + store.followers_count, 0)
  const featuredStores = stores.filter((s) => s.is_featured).length
  const avgFollowers = stores.length > 0 ? Math.round(totalFollowers / stores.length) : 0

  const stats = [
    {
      icon: StoreIcon,
      label: t('total_stores'),
      value: stores.length,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-500/10',
    },
    {
      icon: Users,
      label: t('total_followers'),
      value: totalFollowers,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-50 dark:bg-purple-500/10',
    },
    {
      icon: Star,
      label: t('featured_stores'),
      value: featuredStores,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-500/10',
    },
    {
      icon: TrendingUp,
      label: t('avg_followers'),
      value: avgFollowers,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-muted-foreground mt-1">{t('subtitle')}</p>
        </div>
        <Link href={`/${locale}/seller/stores/new`}>
          <Button className="gap-2 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300">
            <Plus className="h-4 w-4" />
            {t('create_store')}
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <Skeleton className="h-10 w-10 rounded-xl mb-3" />
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-8 w-16" />
                </CardContent>
              </Card>
            ))
          : stats.map((stat, index) => (
              <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className={`inline-flex p-3 rounded-xl ${stat.bg} mb-3 transition-transform duration-300 group-hover:scale-110`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
      </div>

      {/* Analytics */}
      {!loading && stores.length > 0 && (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">{t('analytics')}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Stores by plan */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground">{t('stores_by_plan')}</h3>
                <div className="space-y-2">
                  {(() => {
                    const plans: Record<string, number> = {}
                    stores.forEach((s) => {
                      const plan = s.plan_name || 'Free'
                      plans[plan] = (plans[plan] || 0) + 1
                    })
                    return Object.entries(plans).map(([plan, count]) => (
                      <div key={plan} className="flex items-center justify-between">
                        <span className="text-sm">{plan}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${(count / stores.length) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium w-8 text-right">{count}</span>
                        </div>
                      </div>
                    ))
                  })()}
                </div>
              </div>

              {/* Top stores by followers */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground">{t('top_stores')}</h3>
                <div className="space-y-2">
                  {[...stores]
                    .sort((a, b) => b.followers_count - a.followers_count)
                    .slice(0, 5)
                    .map((store) => (
                      <div key={store.id} className="flex items-center justify-between">
                        <span className="text-sm truncate max-w-[120px]">{store.name}</span>
                        <span className="text-sm font-medium">{store.followers_count} <Users className="inline h-3 w-3" /></span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Overview */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground">{t('overview')}</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm flex items-center gap-1.5">
                      <StoreIcon className="h-3.5 w-3.5" />
                      {t('total_stores')}
                    </span>
                    <span className="text-sm font-bold">{stores.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5" />
                      {t('total_followers')}
                    </span>
                    <span className="text-sm font-bold">{totalFollowers}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5" />
                      {t('featured_stores')}
                    </span>
                    <span className="text-sm font-bold">{featuredStores}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm flex items-center gap-1.5">
                      <TrendingUp className="h-3.5 w-3.5" />
                      {t('avg_followers')}
                    </span>
                    <span className="text-sm font-bold">{avgFollowers}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">{t('quick_actions')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href={`/${locale}/seller/stores`}>
              <div className="flex items-center gap-4 p-4 rounded-xl border hover:bg-muted/50 transition-colors cursor-pointer group">
                <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-500/10 group-hover:scale-110 transition-transform">
                  <StoreIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="font-semibold">{t('my_stores')}</p>
                  <p className="text-xs text-muted-foreground">{t('my_stores_desc')}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto" />
              </div>
            </Link>
            <Link href={`/${locale}/seller/stores/new`}>
              <div className="flex items-center gap-4 p-4 rounded-xl border hover:bg-muted/50 transition-colors cursor-pointer group">
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 group-hover:scale-110 transition-transform">
                  <Plus className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="font-semibold">{t('create_new')}</p>
                  <p className="text-xs text-muted-foreground">{t('create_new_desc')}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto" />
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Recent Stores */}
      {stores.length > 0 && (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">{t('recent_stores')}</h2>
              <Link href={`/${locale}/seller/stores`}>
                <Button variant="ghost" size="sm" className="gap-1">
                  {t('view_all')}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="space-y-3">
              {stores.slice(0, 3).map((store) => (
                <Link key={store.id} href={`/${locale}/seller/stores/${store.id}`}>
                  <div className="flex items-center gap-4 p-4 rounded-xl border hover:bg-muted/50 transition-colors cursor-pointer group">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center overflow-hidden shrink-0">
                      {store.logo ? (
                        <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
                      ) : (
                        <StoreIcon className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold truncate group-hover:text-primary transition-colors">{store.name}</p>
                      <p className="text-sm text-muted-foreground truncate">{store.description || t('no_description')}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {store.followers_count}
                      </p>
                      {store.plan_name && (
                        <p className="text-xs text-muted-foreground">{store.plan_name}</p>
                      )}
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {!loading && stores.length === 0 && (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-12 text-center">
            <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-4">
              <StoreIcon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">{t('no_stores_title')}</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">{t('no_stores_desc')}</p>
            <Link href={`/${locale}/seller/stores/new`}>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                {t('create_first_store')}
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
