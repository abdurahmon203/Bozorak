"use client"

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/skeletons'
import { PageLayout } from '@/components/layout/page-layout'
import { storeService, StoreList } from '@/services/storeService'
import Link from 'next/link'
import {
  Store as StoreIcon,
  Users,
  Search,
  Star,
  ChevronRight,
} from 'lucide-react'

export default function StoresPage() {
  const t = useTranslations('stores_page')
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'en'

  const [stores, setStores] = useState<StoreList[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const data = await storeService.getAll()
        setStores(Array.isArray(data) ? data : [])
      } catch {
        setStores([])
      } finally {
        setLoading(false)
      }
    }
    fetchStores()
  }, [])

  const filteredStores = stores.filter((store) =>
    store.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <PageLayout>
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{t('title')}</h1>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">{t('subtitle')}</p>
          </div>

          {/* Search */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search_placeholder')}
                className="pl-10 h-11"
              />
            </div>
          </div>

          {/* Stores Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="border-0 shadow-sm overflow-hidden">
                  <Skeleton className="h-40 w-full" />
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <Skeleton className="w-12 h-12 rounded-full" />
                      <Skeleton className="h-5 w-32" />
                    </div>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredStores.length === 0 ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="py-16 text-center">
                <StoreIcon className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
                <p className="text-lg font-medium text-muted-foreground">{t('no_stores')}</p>
                <p className="text-sm text-muted-foreground/70 mt-1">{t('no_stores_desc')}</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStores.map((store) => (
                <Link key={store.id} href={`/${locale}/stores/${store.slug}`}>
                  <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer h-full">
                    <div className="relative h-40 bg-gradient-to-br from-primary/20 to-primary/5">
                      {'banner' in store && store.banner ? (
                        <img
                          src={(store as any).banner}
                          alt={store.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <StoreIcon className="h-16 w-16 text-primary/30" />
                        </div>
                      )}
                      {store.is_featured && (
                        <div className="absolute top-3 right-3 px-2 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {t('featured')}
                        </div>
                      )}
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden shrink-0 border-2 border-background">
                          {store.logo ? (
                            <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
                          ) : (
                            <StoreIcon className="h-6 w-6 text-primary" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-bold text-lg truncate group-hover:text-primary transition-colors">
                            {store.name}
                          </h3>
                          {store.plan_name && (
                            <span className="text-xs text-muted-foreground">{store.plan_name}</span>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {(store as any).description || t('no_description')}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="h-3 w-3" />
                          {store.followers_count} {t('followers')}
                        </span>
                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  )
}
