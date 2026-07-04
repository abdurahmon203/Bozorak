"use client"

import { useState, useEffect, useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname, useRouter, useParams } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/skeletons'
import { PageLayout } from '@/components/layout/page-layout'
import { storeService, Store, StoreReview } from '@/services/storeService'
import { productService, ProductList } from '@/services/productService'
import { useAuthStore } from '@/store/authStore'
import { useToast } from '@/components/ui/use-toast'
import Link from 'next/link'
import {
  Store as StoreIcon,
  Users,
  Star,
  Heart,
  MessageSquare,
  Package,
  ThumbsUp,
  Send,
  ArrowLeft,
} from 'lucide-react'

export default function PublicStorePage() {
  const t = useTranslations('store_page')
  const tc = useTranslations('common')
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()
  const locale = pathname.split('/')[1] || 'en'
  const storeSlug = params.slug as string
  const { toast } = useToast()
  const { isAuthenticated, accessToken } = useAuthStore()

  const [store, setStore] = useState<Store | null>(null)
  const [products, setProducts] = useState<ProductList[]>([])
  const [reviews, setReviews] = useState<StoreReview[]>([])
  const [loading, setLoading] = useState(true)
  const [isFollowing, setIsFollowing] = useState(false)
  const [followLoading, setFollowLoading] = useState(false)
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' })
  const [submittingReview, setSubmittingReview] = useState(false)
  const [activeTab, setActiveTab] = useState<'products' | 'reviews'>('products')
  const [likingReviewId, setLikingReviewId] = useState<number | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const storeData = await storeService.getBySlug(storeSlug)
      setStore(storeData)

      const [productsData, reviewsData] = await Promise.all([
        productService.getByStore(storeSlug).catch(() => []),
        storeService.getReviews(storeSlug).catch(() => []),
      ])

      setProducts(Array.isArray(productsData) ? productsData : [])
      setReviews(Array.isArray(reviewsData) ? reviewsData : [])

      if (isAuthenticated && accessToken && storeData) {
        setIsFollowing(storeData.is_following)
      }
    } catch {
      toast({ title: tc('error'), description: t('load_error'), variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }, [storeSlug, isAuthenticated, accessToken, toast, tc, t])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleFollow = async () => {
    if (!isAuthenticated || !store) {
      router.push(`/${locale}/login`)
      return
    }
    setFollowLoading(true)
    try {
      if (isFollowing) {
        await storeService.unfollow(storeSlug)
        setStore((prev) => prev ? { ...prev, followers_count: prev.followers_count - 1, is_following: false } : prev)
        setIsFollowing(false)
      } else {
        await storeService.follow(storeSlug)
        setStore((prev) => prev ? { ...prev, followers_count: prev.followers_count + 1, is_following: true } : prev)
        setIsFollowing(true)
      }
    } catch {
      toast({ title: tc('error'), description: t('follow_error'), variant: 'destructive' })
    } finally {
      setFollowLoading(false)
    }
  }

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated || !store) {
      router.push(`/${locale}/login`)
      return
    }
    setSubmittingReview(true)
    try {
      const newReview = await storeService.createReview({ store: store.id, ...reviewForm })
      setReviews((prev) => [newReview, ...prev])
      setReviewForm({ rating: 5, comment: '' })
      toast({ title: tc('success'), description: t('review_submitted') })
    } catch {
      toast({ title: tc('error'), description: t('review_error'), variant: 'destructive' })
    } finally {
      setSubmittingReview(false)
    }
  }

  const handleLikeReview = async (reviewId: number) => {
    if (!isAuthenticated) {
      router.push(`/${locale}/login`)
      return
    }
    if (likingReviewId === reviewId) return
    setLikingReviewId(reviewId)
    try {
      await storeService.likeReview(reviewId)
      const reviewsData = await storeService.getReviews(storeSlug).catch(() => [])
      setReviews(Array.isArray(reviewsData) ? reviewsData : [])
    } catch {
      // silent
    } finally {
      setLikingReviewId(null)
    }
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString(
      locale === 'ru' ? 'ru-RU' : locale === 'tj' ? 'tg-TJ' : 'en-US',
      { year: 'numeric', month: 'short', day: 'numeric' }
    )
  }

  const getReviewerName = (review: StoreReview) => {
    if (review.user_email) return review.user_email
    return 'User'
  }

  const renderStars = (rating: number, interactive = false, onChange?: (r: number) => void) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <button
        key={i}
        type="button"
        disabled={!interactive}
        onClick={() => interactive && onChange?.(i + 1)}
        className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
      >
        <Star
          className={`h-5 w-5 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'}`}
        />
      </button>
    ))
  }

  if (loading) {
    return (
      <PageLayout>
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-6">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-12 w-full" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-64 w-full rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </PageLayout>
    )
  }

  if (!store) return null

  return (
    <PageLayout>
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Back */}
          <Button variant="ghost" size="sm" onClick={() => router.back()} className="gap-1">
            <ArrowLeft className="h-4 w-4" />
            {tc('back')}
          </Button>

          {/* Banner */}
          <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden">
            {store.banner ? (
              <img src={store.banner} alt={store.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/20 via-primary/10 to-purple-500/20" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex items-end gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-background flex items-center justify-center overflow-hidden border-2 border-background shadow-lg shrink-0">
                  {store.logo ? (
                    <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
                  ) : (
                    <StoreIcon className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h1 className="text-2xl sm:text-3xl font-bold text-white truncate">{store.name}</h1>
                  <div className="flex items-center gap-3 mt-1 text-white/80 text-sm">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {store.followers_count} {t('followers')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Package className="h-4 w-4" />
                      {products.length} {t('products')}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      {reviews.length} {t('reviews')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-muted-foreground">{store.description || t('no_description')}</p>
              {store.plan_name && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary mt-2">
                  {store.plan_name}
                </span>
              )}
            </div>
            <Button
              onClick={handleFollow}
              disabled={followLoading}
              variant={isFollowing ? 'outline' : 'default'}
              className="gap-2 shrink-0"
            >
              <Heart className={`h-4 w-4 ${isFollowing ? 'fill-current' : ''}`} />
              {isFollowing ? t('unfollow') : t('follow')}
            </Button>
          </div>

          {/* Tabs */}
          <div className="border-b">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab('products')}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'products'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {t('tab_products')} ({products.length})
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'reviews'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {t('tab_reviews')} ({reviews.length})
              </button>
            </div>
          </div>

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div>
              {products.length === 0 ? (
                <Card className="border-0 shadow-sm">
                  <CardContent className="py-16 text-center">
                    <Package className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-lg font-medium text-muted-foreground">{t('no_products')}</p>
                    <p className="text-sm text-muted-foreground/70 mt-1">{t('no_products_desc')}</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <Link key={product.id} href={`/${locale}/products/${product.id}`}>
                      <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer h-full">
                        <div className="aspect-square bg-muted relative overflow-hidden">
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="h-16 w-16 text-muted-foreground/30" />
                          </div>
                          {!product.is_active && (
                            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                              <span className="text-sm font-medium text-muted-foreground">{t('inactive')}</span>
                            </div>
                          )}
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold truncate group-hover:text-primary transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-lg font-bold text-primary mt-1">{product.price}</p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <span>{product.brand_name}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {/* Review Form */}
              <Card className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">{t('write_review')}</h3>
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium">{t('rating')}</Label>
                      <div className="flex gap-1 mt-2">
                        {renderStars(reviewForm.rating, true, (r) =>
                          setReviewForm((prev) => ({ ...prev, rating: r }))
                        )}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="comment" className="text-sm font-medium">{t('comment')}</Label>
                      <textarea
                        id="comment"
                        value={reviewForm.comment}
                        onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))}
                        placeholder={t('comment_placeholder')}
                        className="mt-2 flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        rows={3}
                        required
                      />
                    </div>
                    <Button type="submit" disabled={submittingReview || !reviewForm.comment.trim()} className="gap-2">
                      <Send className="h-4 w-4" />
                      {submittingReview ? tc('loading') : t('submit_review')}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Reviews List */}
              {reviews.length === 0 ? (
                <Card className="border-0 shadow-sm">
                  <CardContent className="py-16 text-center">
                    <MessageSquare className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-lg font-medium text-muted-foreground">{t('no_reviews')}</p>
                    <p className="text-sm text-muted-foreground/70 mt-1">{t('no_reviews_desc')}</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => {
                    const reviewerName = getReviewerName(review)
                    return (
                      <Card key={review.id} className="border-0 shadow-sm">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold shrink-0">
                                {reviewerName.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="font-medium">{reviewerName}</p>
                                <div className="flex gap-0.5 mt-1">{renderStars(review.rating)}</div>
                                <p className="text-sm text-muted-foreground mt-2">{review.comment}</p>
                                <p className="text-xs text-muted-foreground/70 mt-2">{formatDate(review.created_at)}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleLikeReview(review.id)}
                              disabled={likingReviewId === review.id}
                              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                              <ThumbsUp className="h-4 w-4" />
                            </button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  )
}
