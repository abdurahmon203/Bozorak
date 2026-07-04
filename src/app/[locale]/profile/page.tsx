"use client"

import * as React from "react"
import { useTranslations } from "next-intl"
import { useRouter, usePathname } from "next/navigation"
import { User, Mail, Calendar, MapPin, Store, LogOut, Camera, Save, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { authService, UserProfile } from "@/services/authService"
import { useAuthStore } from "@/store/authStore"
import { useUserStore } from "@/store/userStore"
import { PageLayout } from "@/components/layout/page-layout"
import { Skeleton } from "@/components/skeletons"

export default function ProfilePage() {
  const t = useTranslations('auth.profile')
  const tc = useTranslations('common')
  const router = useRouter()
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'en'
  const { toast } = useToast()
  const { clearTokens } = useAuthStore()
  const { user, setUser, isLoading } = useUserStore()
  const [isEditing, setIsEditing] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [avatarFile, setAvatarFile] = React.useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = React.useState<string>("")

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile = await authService.getProfile()
        setUser(profile)
      } catch {
        toast({
          variant: "destructive",
          title: t('error_load'),
          description: t('error_load'),
        })
      }
    }
    fetchProfile()
  }, [setUser, toast, t])

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAvatarFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const profileData: Record<string, string | null> = {}
      if (user?.role === 'BUYER') {
        if (user?.profile?.address !== undefined) profileData.address = user.profile.address
        if (user?.profile?.avatar !== undefined) profileData.avatar = user.profile.avatar
      } else if (user?.role === 'SELLER') {
        if (user?.profile?.bio !== undefined) profileData.bio = user.profile.bio
      }
      await authService.partialUpdateProfile({ profile: profileData })

      toast({ title: tc('success'), description: t('success') })
      setIsEditing(false)
    } catch (error) {
      toast({
        variant: "destructive",
        title: tc('error'),
        description: error instanceof Error ? error.message : t('error_update'),
      })
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = async () => {
    try {
      const authStore = useAuthStore.getState()
      await authService.logout(authStore.refreshToken || '')
    } catch {
      // ignore
    } finally {
      clearTokens()
      router.push(`/${locale}`)
    }
  }

  if (isLoading || !user) {
    return (
      <PageLayout>
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-6">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-48 w-full rounded-xl" />
          </div>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout>
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
              <p className="text-muted-foreground mt-1">{t('subtitle')}</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2">
              <LogOut className="h-4 w-4" />
              {t('logout')}
            </Button>
          </div>

          {/* Profile Card */}
          <Card className="border-0 shadow-sm overflow-hidden">
            {/* Banner */}
            <div className="h-32 sm:h-40 bg-gradient-to-br from-primary/20 via-primary/10 to-purple-500/20 relative">
              <div className="absolute -bottom-12 left-6 sm:left-8">
                <div className="relative">
                  <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold overflow-hidden border-4 border-background shadow-lg">
                    {avatarPreview ? (
                      <img src={avatarPreview} alt="Avatar" className="h-full w-full object-cover" />
                    ) : user.profile?.avatar ? (
                      <img src={user.profile.avatar} alt="Avatar" className="h-full w-full object-cover" />
                    ) : (
                      user.first_name?.charAt(0).toUpperCase()
                    )}
                  </div>
                  <label
                    htmlFor="avatar"
                    className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors shadow-md"
                  >
                    <Camera className="h-4 w-4 text-primary-foreground" />
                  </label>
                  <input
                    id="avatar"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            <CardContent className="pt-16 px-6 sm:px-8 pb-8">
              {/* User Info */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold">{user.first_name} {user.last_name}</h2>
                <p className="text-muted-foreground">{user.email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    user.role === 'SELLER'
                      ? 'bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                  }`}>
                    {user.role === 'BUYER' ? t('role_buyer') : t('role_seller')}
                  </span>
                </div>
              </div>

              {/* Basic Info */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <User className="h-5 w-5 text-muted-foreground" />
                    {t('settings')}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="first_name" className="text-sm font-medium">{t('first_name')}</Label>
                      <Input
                        id="first_name"
                        value={user.first_name}
                        onChange={(e) => setUser({ ...user, first_name: e.target.value })}
                        disabled
                        className="h-11"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="last_name" className="text-sm font-medium">{t('last_name')}</Label>
                      <Input
                        id="last_name"
                        value={user.last_name}
                        onChange={(e) => setUser({ ...user, last_name: e.target.value })}
                        disabled
                        className="h-11"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="age" className="text-sm font-medium">{t('age')}</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="age"
                          type="number"
                          value={user.age ?? ''}
                          onChange={(e) => setUser({ ...user, age: parseInt(e.target.value) || null })}
                          className="pl-10 h-11"
                          disabled
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">{t('email')}</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          value={user.email}
                          className="pl-10 h-11"
                          disabled
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Role-specific fields */}
                {user.role === 'BUYER' && (
                  <div className="pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <User className="h-5 w-5 text-muted-foreground" />
                      {t('buyer_profile')}
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-sm font-medium">{t('address')}</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="address"
                          value={user.profile?.address || ''}
                          onChange={(e) => setUser({
                            ...user,
                            profile: { ...user.profile, address: e.target.value }
                          })}
                          className="pl-10 h-11"
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {user.role === 'SELLER' && (
                  <div className="pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Store className="h-5 w-5 text-muted-foreground" />
                      {t('seller_profile')}
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="seller_bio" className="text-sm font-medium">{t('bio')}</Label>
                      <textarea
                        id="seller_bio"
                        value={user.profile?.bio || ''}
                        onChange={(e) => setUser({
                          ...user,
                          profile: { ...user.profile, bio: e.target.value }
                        })}
                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={!isEditing}
                        rows={3}
                      />
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-6 border-t">
                  {isEditing ? (
                    <>
                      <Button onClick={handleSave} className="flex-1 gap-2" disabled={saving}>
                        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        {t('save_changes')}
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)} className="flex-1">
                        {t('cancel')}
                      </Button>
                    </>
                  ) : (
                    <Button onClick={() => setIsEditing(true)} className="flex-1">
                      {t('edit_profile')}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  )
}
