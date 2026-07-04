"use client"

import { useState, useEffect, useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { StoreList } from '@/services/storeService'
import { ChevronLeft, ChevronRight, Store as StoreIcon } from 'lucide-react'
import Link from 'next/link'

interface StoreCarouselProps {
  stores: StoreList[]
}

export function StoreCarousel({ stores }: StoreCarouselProps) {
  const t = useTranslations('home')
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'en'
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % stores.length)
  }, [stores.length])

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + stores.length) % stores.length)
  }, [stores.length])

  useEffect(() => {
    if (!isAutoPlaying || stores.length <= 1) return
    const interval = setInterval(next, 4000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, next, stores.length])

  if (stores.length === 0) return null

  const getVisibleStores = () => {
    const visible: StoreList[] = []
    for (let i = 0; i < Math.min(3, stores.length); i++) {
      visible.push(stores[(currentIndex + i) % stores.length])
    }
    return visible
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {getVisibleStores().map((store) => (
          <Link key={store.id} href={`/${locale}/stores/${store.slug}`}>
            <Card
              className="border-0 shadow-sm hover:shadow-xl transition-all duration-500 group cursor-pointer overflow-hidden h-full"
            >
              <div className="relative h-40 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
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
                  <div className="absolute top-3 right-3 px-2 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    {t('stores.featured')}
                  </div>
                )}
              </div>
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden shrink-0">
                    {store.logo ? (
                      <img
                        src={store.logo}
                        alt={store.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <StoreIcon className="h-5 w-5 text-primary" />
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
                  {(store as any).description || t('stores.no_description')}
                </p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="font-semibold text-foreground">{store.followers_count}</span>
                    {t('stores.followers')}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {stores.length > 3 && (
        <>
          <button
            onClick={prev}
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border shadow-md flex items-center justify-center hover:bg-background transition-colors z-10"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border shadow-md flex items-center justify-center hover:bg-background transition-colors z-10"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {stores.length > 3 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: Math.ceil(stores.length / 3) }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i * 3)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                Math.floor(currentIndex / 3) === i
                  ? 'bg-primary w-6'
                  : 'bg-primary/30 hover:bg-primary/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
