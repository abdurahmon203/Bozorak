"use client"

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname, useRouter, useParams } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/skeletons'
import { storeService, Store, CreateStoreData, UpdateStoreData } from '@/services/storeService'
import { useToast } from '@/components/ui/use-toast'
import {
  Store as StoreIcon,
  Upload,
  ArrowLeft,
  Loader2,
  Image as ImageIcon,
} from 'lucide-react'

export default function EditStorePage() {
  const t = useTranslations('seller.edit_store')
  const tc = useTranslations('common')
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()
  const locale = pathname.split('/')[1] || 'en'
  const storeId = params.id as string
  const { toast } = useToast()

  const [store, setStore] = useState<Store | null>(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState<UpdateStoreData>({
    name: '',
    description: '',
    logo: null,
    banner: null,
  })
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [bannerPreview, setBannerPreview] = useState<string | null>(null)

  useEffect(() => {
    const fetchStore = async () => {
      try {
        const myStores = await storeService.getMyStores()
        const found = myStores.find((s: Store) => s.id === Number(storeId))
        if (!found) throw new Error('Store not found')
        setStore(found)
        setFormData({
          name: found.name,
          description: found.description,
          logo: found.logo,
          banner: found.banner,
        })
        if (found.logo) setLogoPreview(found.logo)
        if (found.banner) setBannerPreview(found.banner)
      } catch {
        toast({ title: tc('error'), description: t('load_error'), variant: 'destructive' })
        router.push(`/${locale}/seller/stores`)
      } finally {
        setLoading(false)
      }
    }
    fetchStore()
  }, [storeId])

  const handleFileChange = (field: 'logo' | 'banner', file: File | null) => {
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        if (field === 'logo') setLogoPreview(reader.result as string)
        else setBannerPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      setFormData((prev) => ({ ...prev, [field]: file as unknown as string }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setSubmitting(true)

    try {
      if (!store) return
      await storeService.update(store.slug, formData)
      toast({ title: tc('success'), description: t('success') })
      router.push(`/${locale}/seller/stores/${storeId}`)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('error')
      try {
        const parsed = JSON.parse(message)
        setErrors(parsed)
      } catch {
        toast({ title: tc('error'), description: message, variant: 'destructive' })
      }
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-96 w-full rounded-xl" />
      </div>
    )
  }

  if (!store) return null

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 mb-4"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4" />
          {tc('back')}
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground mt-1">{t('subtitle')}</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Banner Upload */}
            <div>
              <Label className="text-base font-semibold">{t('banner')}</Label>
              <p className="text-sm text-muted-foreground mb-3">{t('banner_desc')}</p>
              <div
                className="relative h-48 rounded-xl border-2 border-dashed hover:border-primary/50 transition-colors cursor-pointer overflow-hidden group"
                onClick={() => document.getElementById('banner-input')?.click()}
              >
                {bannerPreview ? (
                  <img src={bannerPreview} alt="Banner" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground">
                    <ImageIcon className="h-10 w-10 mb-2" />
                    <p className="text-sm">{t('banner_upload')}</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="px-4 py-2 bg-background/90 rounded-lg backdrop-blur-sm">
                    <Upload className="h-5 w-5 mx-auto" />
                  </div>
                </div>
              </div>
              <input
                id="banner-input"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileChange('banner', e.target.files?.[0] || null)}
              />
              {errors.banner && <p className="text-sm text-destructive mt-1">{errors.banner[0]}</p>}
            </div>

            {/* Logo Upload */}
            <div>
              <Label className="text-base font-semibold">{t('logo')}</Label>
              <p className="text-sm text-muted-foreground mb-3">{t('logo_desc')}</p>
              <div className="flex items-center gap-4">
                <div
                  className="relative w-24 h-24 rounded-xl border-2 border-dashed hover:border-primary/50 transition-colors cursor-pointer overflow-hidden group shrink-0"
                  onClick={() => document.getElementById('logo-input')?.click()}
                >
                  {logoPreview ? (
                    <img src={logoPreview} alt="Logo" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground">
                      <StoreIcon className="h-8 w-8" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Upload className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium">{t('logo_upload')}</p>
                  <p className="text-xs text-muted-foreground">{t('logo_recommend')}</p>
                </div>
              </div>
              <input
                id="logo-input"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileChange('logo', e.target.files?.[0] || null)}
              />
              {errors.logo && <p className="text-sm text-destructive mt-1">{errors.logo[0]}</p>}
            </div>

            {/* Name */}
            <div>
              <Label htmlFor="name" className="text-base font-semibold">{t('name')}</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder={t('name_placeholder')}
                className="mt-2"
                required
              />
              {errors.name && <p className="text-sm text-destructive mt-1">{errors.name[0]}</p>}
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-base font-semibold">{t('description')}</Label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                placeholder={t('description_placeholder')}
                className="mt-2 flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                rows={4}
              />
              {errors.description && <p className="text-sm text-destructive mt-1">{errors.description[0]}</p>}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => router.back()}
              >
                {tc('cancel')}
              </Button>
              <Button type="submit" className="flex-1 gap-2" disabled={submitting}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {t('submit')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
