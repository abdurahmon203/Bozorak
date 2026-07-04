import createMiddleware from 'next-intl/middleware'
import { Language } from '@/lib/constants'

export default createMiddleware({
  locales: ['en', 'ru', 'tj'] as Language[],
  defaultLocale: 'en' as Language,
  localePrefix: 'as-needed',
})

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
