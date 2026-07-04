"use client"

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname, useRouter, useParams } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/skeletons'
import { storeService, Store, StoreReview } from '@/services/storeService'
import { useToast } from '@/components/ui/use-toast'
import Link from 'next/link'
import {
  Store as StoreIcon,
  Users,
  Star,
  Pencil,
  ArrowLeft,
  Package,
  MessageSquare,
  Calendar,
  ExternalLink,
  Heart,
} from 'lucide-react'

export default function StoreDetailsPage() {
  const t = useTranslations('seller.store_details')
  const tc = useTranslations('common')
  const th = useTranslations('home')
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()
  const locale = pathname.split('/')[1] || 'en'
  const storeId = params.id as string
  const { toast } = useToast()

  const [store, setStore] = useState<Store | null>(null)
  const [reviews, setReviews] = useState<StoreReview[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const myStores = await storeService.getMyStores()
        const found = myStores.find((s: Store) => s.id === Number(storeId))
        if (!found) {
          toast({ title: tc('error'), description: t('load_error'), variant: 'destructive' })
          router.push(`/${locale}/seller/stores`)
          return
        }
        const [reviewsData] = await Promise.all([
          storeService.getReviews(found.slug).catch(() => []),
        ])
        setStore(found)
        setReviews(reviewsData)
      } catch {
        toast({ title: tc('error'), description: t('load_error'), variant: 'destructive' })
        router.push(`/${locale}/seller/stores`)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [storeId])

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString(locale === 'ru' ? 'ru-RU' : locale === 'tj' ? 'tg-TJ' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'}`}
      />
    ))
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full rounded-xl" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2"><Skeleton className="h-48 w-full" /></div>
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    )
  }

  if (!store) return null

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()} className="gap-1">
          <ArrowLeft className="h-4 w-4" />
          {tc('back')}
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{store.name}</h1>
          {store.plan_name && (
            <span className="text-sm text-muted-foreground">{store.plan_name}</span>
          )}
        </div>
        <Link href={`/${locale}/seller/stores/${store.id}/edit`}>
          <Button variant="outline" className="gap-2">
            <Pencil className="h-4 w-4" />
            {t('edit_store')}
          </Button>
        </Link>
      </div>

      {/* Banner */}
      <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden">
        {store.banner ? (
          <img src={store.banner} alt={store.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <StoreIcon className="h-24 w-24 text-primary/30" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Store Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden shrink-0">
                  {store.logo ? (
                    <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
                  ) : (
                    <StoreIcon className="h-8 w-8 text-primary" />
                  )}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{store.name}</h2>
                  <p className="text-sm text-muted-foreground">{store.description || t('no_description')}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {store.followers_count} {th('stores.followers')}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {t('created')} {formatDate(store.created_at)}
                </span>
                {store.is_featured && (
                  <span className="flex items-center gap-1 text-primary">
                    <Star className="h-4 w-4" />
                    {t('featured')}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Products Section Placeholder */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{t('products')}</h3>
              </div>
              <div className="py-12 text-center border-2 border-dashed rounded-xl">
                <Package className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-muted-foreground font-medium">{t('no_products_title')}</p>
                <p className="text-sm text-muted-foreground/70 mt-1">{t('no_products_desc')}</p>
              </div>
            </CardContent>
          </Card>

          {/* Reviews */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{t('reviews')}</h3>
                <span className="text-sm text-muted-foreground">{reviews.length} {t('total_reviews')}</span>
              </div>
              {reviews.length === 0 ? (
                <div className="py-12 text-center border-2 border-dashed rounded-xl">
                  <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
                  <p className="text-muted-foreground font-medium">{t('no_reviews')}</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">{t('no_reviews_desc')}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-4 border rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold">
                            {review.user_email?.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <span className="font-medium text-sm">{review.user_email}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{formatDate(review.created_at)}</span>
                      </div>
                      <div className="flex gap-0.5 mb-2">{renderStars(review.rating)}</div>
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">{t('store_stats')}</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{th('stores.followers')}</span>
                  <span className="font-semibold">{store.followers_count}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t('plan')}</span>
                  <span className="font-semibold">{store.plan_name || t('free')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t('reviews')}</span>
                  <span className="font-semibold">{reviews.length}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">{t('actions')}</h3>
              <div className="space-y-3">
                <Link href={`/${locale}/seller/stores/${store.id}/edit`}>
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <Pencil className="h-4 w-4" />
                    {t('edit_store')}
                  </Button>
                </Link>
                <Button variant="outline" className="w-full gap-2 justify-start" disabled>
                  <Heart className="h-4 w-4" />
                  {t('view_followers')} (Coming Soon)
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
