"use client"

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/skeletons'
import { storeService, Store } from '@/services/storeService'
import { useToast } from '@/components/ui/use-toast'
import Link from 'next/link'
import {
  Store as StoreIcon,
  Users,
  Plus,
  Pencil,
  Trash2,
  Eye,
  Star,
  Calendar,
} from 'lucide-react'

export default function MyStoresPage() {
  const t = useTranslations('seller.my_stores')
  const tc = useTranslations('common')
  const pathname = usePathname()
  const router = useRouter()
  const locale = pathname.split('/')[1] || 'en'
  const { toast } = useToast()

  const [stores, setStores] = useState<Store[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  useEffect(() => {
    fetchStores()
  }, [])

  const fetchStores = async () => {
    try {
      const data = await storeService.getMyStores()
      setStores(Array.isArray(data) ? data : [])
    } catch {
      toast({ title: tc('error'), description: t('load_error'), variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (slug: string) => {
    if (!confirm(t('confirm_delete'))) return
    setDeletingId(stores.find(s => s.slug === slug)?.id ?? null)
    try {
      await storeService.delete(slug)
      setStores((prev) => prev.filter((s) => s.slug !== slug))
      toast({ title: tc('success'), description: t('deleted') })
    } catch {
      toast({ title: tc('error'), description: t('delete_error'), variant: 'destructive' })
    } finally {
      setDeletingId(null)
    }
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString(locale === 'ru' ? 'ru-RU' : locale === 'tj' ? 'tg-TJ' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="space-y-8">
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

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="border-0 shadow-sm overflow-hidden">
              <Skeleton className="h-40 w-full" />
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <Skeleton className="h-5 w-32" />
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3 mb-4" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-8 w-20" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : stores.length === 0 ? (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-12 text-center">
            <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-4">
              <StoreIcon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">{t('empty_title')}</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">{t('empty_desc')}</p>
            <Link href={`/${locale}/seller/stores/new`}>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                {t('create_first')}
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => (
            <Card key={store.id} className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
              <div className="relative h-40 bg-gradient-to-br from-primary/20 to-primary/5">
                {store.banner ? (
                  <img src={store.banner} alt={store.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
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
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden shrink-0">
                    {store.logo ? (
                      <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
                    ) : (
                      <StoreIcon className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-lg truncate group-hover:text-primary transition-colors">{store.name}</h3>
                    {store.plan_name && (
                      <span className="text-xs text-muted-foreground">{store.plan_name}</span>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{store.description || t('no_description')}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {store.followers_count} {t('followers')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(store.created_at)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Link href={`/${locale}/seller/stores/${store.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full gap-1">
                      <Eye className="h-3 w-3" />
                      {t('view')}
                    </Button>
                  </Link>
                  <Link href={`/${locale}/seller/stores/${store.id}/edit`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full gap-1">
                      <Pencil className="h-3 w-3" />
                      {t('edit')}
                    </Button>
                  </Link>
                  <Button
                      variant="outline"
                      size="sm"
                      className="gap-1 text-destructive hover:text-destructive"
                      onClick={() => handleDelete(store.slug)}
                      disabled={deletingId === store.id}
                    >
                      <Trash2 className="h-3 w-3" />
                      {deletingId === store.id ? tc('loading') : t('delete')}
                    </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
