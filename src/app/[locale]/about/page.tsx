"use client"

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { PageLayout } from '@/components/layout/page-layout'
import { 
  Target, 
  Eye,
  Store,
  Users,
  TrendingUp,
  Rocket,
  CheckCircle2,
  Star,
  Heart,
  Shield,
  ShoppingBag,
  ArrowRight,
  Zap,
  Globe
} from 'lucide-react'

export default function AboutPage() {
  const t = useTranslations('about')
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'en'

  const faqs = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4') },
  ]

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-dot opacity-30 dark:opacity-10" />
        <div className="absolute top-20 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance animate-fade-in-up">
            {t('hero.title')}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-balance animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {t('hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-0 bg-gradient-to-br from-primary/5 to-primary/10 hover:from-primary/10 hover:to-primary/15 transition-all duration-500 shadow-sm hover:shadow-md">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-4">{t('mission.title')}</h2>
                <p className="text-muted-foreground leading-relaxed">{t('mission.desc')}</p>
              </CardContent>
            </Card>
            <Card className="border-0 bg-gradient-to-br from-purple-500/5 to-purple-500/10 hover:from-purple-500/10 hover:to-purple-500/15 transition-all duration-500 shadow-sm hover:shadow-md">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-5">
                  <Eye className="h-6 w-6 text-purple-500" />
                </div>
                <h2 className="text-2xl font-bold mb-4">{t('vision.title')}</h2>
                <p className="text-muted-foreground leading-relaxed">{t('vision.desc')}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What is Bozorak */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">{t('what.title')}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              {t('what.desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Why Bozorak - Benefits for Sellers */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{t('sellers.title')}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Store, title: t('sellers.easy'), desc: t('sellers.easy_desc') },
              { icon: Users, title: t('sellers.reach'), desc: t('sellers.reach_desc') },
              { icon: TrendingUp, title: t('sellers.grow'), desc: t('sellers.grow_desc') },
            ].map((item, index) => (
              <Card key={index} className="border-0 text-center shadow-sm hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-4 transition-transform duration-300 group-hover:scale-110">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits for Buyers */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{t('buyers.title')}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: ShoppingBag, title: t('buyers.variety'), desc: t('buyers.variety_desc') },
              { icon: Shield, title: t('buyers.trust'), desc: t('buyers.trust_desc') },
              { icon: Heart, title: t('buyers.support'), desc: t('buyers.support_desc') },
            ].map((item, index) => (
              <Card key={index} className="border-0 text-center shadow-sm hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="inline-flex p-4 rounded-2xl bg-purple-500/10 text-purple-500 mb-4 transition-transform duration-300 group-hover:scale-110">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <Rocket className="h-12 w-12 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">{t('future.title')}</h2>
          <p className="text-lg text-primary-foreground/80 mb-8">{t('future.desc')}</p>
          <div className="grid md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            {[
              t('future.goal1'),
              t('future.goal2'),
              t('future.goal3'),
              t('future.goal4'),
            ].map((goal, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>{goal}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{t('faq.title')}</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-sm font-bold text-primary">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                      <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{t('hero.title')}</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={`/${locale}/register`}>
              <Button size="lg" className="h-12 px-8 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300">
                {t('nav.register')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href={`/${locale}/contact`}>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold transition-all duration-300">
                {t('footer.contact')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
