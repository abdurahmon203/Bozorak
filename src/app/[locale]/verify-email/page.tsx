"use client"

import * as React from "react"
import { useTranslations } from "next-intl"
import { Suspense } from "react"
import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { authService, RegisterOtpData } from "@/services/authService"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { LanguageSwitcher } from "@/components/language-switcher"

function VerifyEmailForm() {
  const t = useTranslations('auth.verify_email')
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'en'
  const { toast } = useToast()
  const email = searchParams.get('email') || ''
  const [code, setCode] = React.useState(['', '', '', '', '', ''])
  const [countdown, setCountdown] = React.useState(60)
  const [canResend, setCanResend] = React.useState(false)
  const [isVerified, setIsVerified] = React.useState(false)
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])

  React.useEffect(() => {
    let timer: NodeJS.Timeout
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000)
    } else {
      setCanResend(true)
    }
    return () => clearTimeout(timer)
  }, [countdown])

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0]
    }
    
    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleResend = async () => {
    try {
      await authService.requestRegisterOtp({ email } as RegisterOtpData)
      setCountdown(60)
      setCanResend(false)
      toast({
        title: t('success'),
        description: t('code_resent'),
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to resend code",
      })
    }
  }

  const handleVerify = async () => {
    const verificationCode = code.join('')
    if (verificationCode.length !== 6) {
      toast({
        variant: "destructive",
        title: t('error'),
        description: t('invalid_code'),
      })
      return
    }

    try {
      await authService.verifyRegisterOtp({ email, otp_code: verificationCode })
      setIsVerified(true)
      toast({
       title: "Success",
        description: t('success'),
      })
      
      setTimeout(() => {
        router.push(`/${locale}/login`)
      }, 2000)
    } catch (error) {
      toast({
        variant: "destructive",
        title: t('error'),
        description: error instanceof Error ? error.message : t('error'),
      })
    }
  }

  if (isVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
        <div className="absolute top-4 right-4 flex gap-2">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>

        <Card className="w-full max-w-md shadow-2xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-center">
          <CardContent className="pt-6">
            <div className="flex justify-center mb-4">
              <div className="h-20 w-20 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold mb-2">{t('success')}</CardTitle>
            <CardDescription className="text-base">
              {t('redirecting')}
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="absolute top-4 right-4 flex gap-2">
        <ThemeSwitcher />
        <LanguageSwitcher />
      </div>

      <Card className="w-full max-w-md shadow-2xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
              <Mail className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t('title')}
          </CardTitle>
          <CardDescription className="text-base">
            {t('subtitle')}
          </CardDescription>
          <p className="text-sm text-muted-foreground font-medium">{email}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center gap-2">
            {code.map((digit, index) => (
              <Input
                key={index}
                ref={(el) => { inputRefs.current[index] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-12 text-center text-2xl font-bold"
              />
            ))}
          </div>

          <Button 
            onClick={handleVerify} 
            className="w-full h-11 text-base"
            disabled={code.join('').length !== 6}
          >
            {t('submit')}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          <div className="text-center">
            {canResend ? (
              <Button
                variant="link"
                onClick={handleResend}
                className="text-sm"
              >
                {t('resend_code')}
              </Button>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t('resend_in').replace('{seconds}', countdown.toString())}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    }>
      <VerifyEmailForm />
    </Suspense>
  )
}
