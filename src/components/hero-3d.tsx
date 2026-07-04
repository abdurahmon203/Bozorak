"use client"

import { useEffect, useRef } from 'react'
import { ShoppingBag, Store, Star, TrendingUp, Zap, Shield } from 'lucide-react'

const shapes = [
  { icon: ShoppingBag, color: '#8b5cf6', label: 'Products' },
  { icon: Store, color: '#ec4899', label: 'Stores' },
  { icon: Star, color: '#f59e0b', label: 'Reviews' },
  { icon: TrendingUp, color: '#10b981', label: 'Growth' },
  { icon: Zap, color: '#06b6d4', label: 'Fast' },
  { icon: Shield, color: '#ef4444', label: 'Secure' },
]

function FloatingCard({ icon: Icon, color, label, index }: {
  icon: typeof ShoppingBag
  color: string
  label: string
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null!)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const animate = () => {
      const t = Date.now() / 1000
      const x = Math.sin(t * 0.5 + index * 1.2) * 30
      const y = Math.cos(t * 0.4 + index * 1.5) * 20
      const rotX = Math.sin(t * 0.3 + index * 0.8) * 10
      const rotY = Math.cos(t * 0.35 + index * 1.1) * 15
      const scale = 1 + Math.sin(t * 0.2 + index * 0.5) * 0.05
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`
      requestAnimationFrame(animate)
    }
    const frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [index])

  return (
    <div
      ref={ref}
      className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-2xl flex flex-col items-center justify-center gap-1.5 shadow-lg backdrop-blur-xl border border-white/10"
      style={{
        backgroundColor: `${color}15`,
        borderColor: `${color}30`,
        boxShadow: `0 8px 32px ${color}20`,
        left: `${15 + index * 14}%`,
        top: `${20 + (index % 3) * 25}%`,
      }}
    >
      <Icon className="w-6 h-6 sm:w-7 sm:h-7" style={{ color }} />
      <span className="text-[10px] sm:text-xs font-medium text-foreground/70">{label}</span>
    </div>
  )
}

function GlowOrb({ color, size, position, delay }: {
  color: string
  size: number
  position: { top?: string; left?: string; right?: string; bottom?: string }
  delay: number
}) {
  const ref = useRef<HTMLDivElement>(null!)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const animate = () => {
      const t = Date.now() / 1000
      const x = Math.sin(t * 0.3 + delay) * 20
      const y = Math.cos(t * 0.25 + delay) * 15
      el.style.transform = `translate(${x}px, ${y}px)`
      requestAnimationFrame(animate)
    }
    const frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [delay])

  return (
    <div
      ref={ref}
      className="absolute rounded-full blur-3xl"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}40, ${color}10, transparent)`,
        ...position,
      }}
    />
  )
}

export default function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null!)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouse = (e: MouseEvent) => {
      const { left, top, width, height } = container.getBoundingClientRect()
      const x = (e.clientX - left) / width - 0.5
      const y = (e.clientY - top) / height - 0.5
      container.style.setProperty('--mouse-x', `${x * 20}px`)
      container.style.setProperty('--mouse-y', `${y * 20}px`)
    }

    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden perspective-[1000px]"
      style={{ transform: 'translate(var(--mouse-x, 0), var(--mouse-y, 0))' }}
    >
      <GlowOrb color="#8b5cf6" size={400} position={{ top: '-5%', left: '-5%' }} delay={0} />
      <GlowOrb color="#ec4899" size={350} position={{ bottom: '-5%', right: '-5%' }} delay={2} />
      <GlowOrb color="#06b6d4" size={300} position={{ top: '40%', right: '20%' }} delay={4} />

      <div className="absolute inset-0 preserve-3d" style={{ transform: 'translateZ(-50px)' }}>
        {shapes.map((item, i) => (
          <FloatingCard key={i} {...item} index={i} />
        ))}
      </div>
    </div>
  )
}
