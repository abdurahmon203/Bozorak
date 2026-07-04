"use client"

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import dynamic from 'next/dynamic'

const Hero3D = dynamic(() => import('@/components/hero-3d'), { ssr: false })
import { Card, CardContent } from '@/components/ui/card'
import { PageLayout } from '@/components/layout/page-layout'
import { StoreCarousel } from '@/components/store-carousel'
import { CategorySkeleton, StoreCarouselSkeleton } from '@/components/skeletons'
import { categoryService, Category } from '@/services/categoryService'
import { storeService, StoreList } from '@/services/storeService'
import {
  ShoppingBag,
  Store as StoreIcon,
  Users,
  TrendingUp,
  Shield,
  Zap,
  ArrowRight,
  Star,
  Globe,
  Heart,
  ShoppingCart,
  ChevronRight,
} from 'lucide-react'

const CATEGORY_COLORS = [
  'from-blue-500 to-blue-600',
  'from-purple-500 to-purple-600',
  'from-rose-500 to-rose-600',
  'from-emerald-500 to-emerald-600',
  'from-amber-500 to-amber-600',
  'from-orange-500 to-orange-600',
  'from-cyan-500 to-cyan-600',
  'from-pink-500 to-pink-600',
  'from-indigo-500 to-indigo-600',
  'from-teal-500 to-teal-600',
]

const CATEGORY_ICONS = [ShoppingBag, StoreIcon, Heart, Globe, Zap, ShoppingCart, Star, TrendingUp, Shield, Users]

export default function HomePage() {
  const t = useTranslations('home')
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'en'

  const [categories, setCategories] = useState<Category[]>([])
  const [stores, setStores] = useState<StoreList[]>([])
  const [loadingCategories, setLoadingCategories] = useState(true)
  const [loadingStores, setLoadingStores] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catData, storeData] = await Promise.all([
          categoryService.getAll().catch(() => []),
          storeService.getFeatured().catch(() => storeService.getAll().catch(() => [])),
        ])
        setCategories(Array.isArray(catData) ? catData : [])
        setStores(Array.isArray(storeData) ? storeData : [])
      } finally {
        setLoadingCategories(false)
        setLoadingStores(false)
      }
    }
    fetchData()
  }, [])

  const features = [
    { icon: Shield, title: t('why.secure'), desc: t('why.secure_desc') },
    { icon: TrendingUp, title: t('why.grow'), desc: t('why.grow_desc') },
    { icon: Users, title: t('why.community'), desc: t('why.community_desc') },
    { icon: Zap, title: t('why.fast'), desc: t('why.fast_desc') },
  ]

  const stats = [
    { value: '10K+', label: t('stats.sellers') },
    { value: '50K+', label: t('stats.products') },
    { value: '100K+', label: t('stats.customers') },
    { value: '99%', label: t('stats.satisfaction') },
  ]

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <Hero3D />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background -z-[5]" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-fade-in">
            <ShoppingBag className="h-4 w-4" />
            <span>{t('intro.title')}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance animate-fade-in-up">
            {t('hero.title')}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-balance animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Link href={`/${locale}/register`}>
              <Button size="lg" className="h-12 px-8 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300">
                {t('hero.start_selling')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href={`/${locale}/register`}>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold transition-all duration-300">
                {t('hero.start_buying')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{t('intro.title')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t('intro.subtitle')}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-0 bg-gradient-to-br from-primary/5 to-primary/10 hover:from-primary/10 hover:to-primary/15 transition-all duration-500 shadow-sm hover:shadow-md">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <StoreIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('intro.sellers_title')}</h3>
                <p className="text-muted-foreground leading-relaxed">{t('intro.sellers_desc')}</p>
              </CardContent>
            </Card>
            <Card className="border-0 bg-gradient-to-br from-purple-500/5 to-purple-500/10 hover:from-purple-500/10 hover:to-purple-500/15 transition-all duration-500 shadow-sm hover:shadow-md">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-5">
                  <ShoppingBag className="h-6 w-6 text-purple-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t('intro.buyers_title')}</h3>
                <p className="text-muted-foreground leading-relaxed">{t('intro.buyers_desc')}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{t('categories.title')}</h2>
          </div>
          {loadingCategories ? (
            <CategorySkeleton />
          ) : categories.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.slice(0, 6).map((category, index) => {
                const IconComp = CATEGORY_ICONS[index % CATEGORY_ICONS.length]
                const color = CATEGORY_COLORS[index % CATEGORY_COLORS.length]
                return (
                  <Link key={category.id} href={`/${locale}/categories/${category.slug}`}>
                    <Card className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden h-full">
                      <CardContent className="p-6 text-center">
                        <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${color} text-white mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                          {category.image ? (
                            <img src={category.image} alt={category.name} className="h-6 w-6 object-contain" />
                          ) : (
                            <IconComp className="h-6 w-6" />
                          )}
                        </div>
                        <p className="font-semibold text-sm">{category.name}</p>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { icon: ShoppingBag, name: t('categories.electronics'), color: 'from-blue-500 to-blue-600' },
                { icon: StoreIcon, name: t('categories.fashion'), color: 'from-purple-500 to-purple-600' },
                { icon: Heart, name: t('categories.health'), color: 'from-rose-500 to-rose-600' },
                { icon: Globe, name: t('categories.home'), color: 'from-emerald-500 to-emerald-600' },
                { icon: Zap, name: t('categories.sports'), color: 'from-amber-500 to-amber-600' },
                { icon: ShoppingCart, name: t('categories.food'), color: 'from-orange-500 to-orange-600' },
              ].map((category, index) => (
                <Card key={index} className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden">
                  <CardContent className="p-6 text-center">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${category.color} text-white mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                      <category.icon className="h-6 w-6" />
                    </div>
                    <p className="font-semibold text-sm">{category.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          {categories.length > 6 && (
            <div className="text-center mt-8">
              <Link href={`/${locale}/categories`}>
                <Button variant="outline" className="gap-2">
                  {t('categories.view_all')}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Featured Stores Section */}
      {stores.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <Link href={`/${locale}/stores`}>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 hover:text-primary transition-colors cursor-pointer">{t('stores.title')}</h2>
              </Link>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t('stores.subtitle')}</p>
            </div>
            {loadingStores ? (
              <StoreCarouselSkeleton />
            ) : (
              <StoreCarousel stores={stores} />
            )}
            <div className="text-center mt-8">
              <Link href={`/${locale}/stores`}>
                <Button variant="outline" className="gap-2">
                  {t('stores.view_all')}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Why Bozorak Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{t('why.title')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t('why.subtitle')}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 text-center shadow-sm hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-4 transition-transform duration-300 group-hover:scale-110">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{t('stats.title')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{t('cta.title')}</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>
          <Link href={`/${locale}/register`}>
            <Button size="lg" className="h-12 px-8 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300">
              {t('cta.button')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
