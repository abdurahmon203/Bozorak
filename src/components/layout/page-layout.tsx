"use client"

import { Header } from "./header"
import { Footer } from "./footer"

interface PageLayoutProps {
  children: React.ReactNode
  className?: string
}

export function PageLayout({ children, className }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className={className}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
