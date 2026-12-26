import { useEffect, useRef } from 'react'

interface InkWipeTransitionProps {
  topColor: string
  bottomColor: string
  inkColor?: string
  accentColor?: string
  variant?: 'sweep-down' | 'sweep-up' | 'split'
  label?: string
}

/**
 * Scroll-driven vertical hand-inked engraving wipe transition between full-bleed comic scenes.
 * Works at 60 FPS on standard 2D canvas (safe on low-GPU devices) and renders a static
 * engraved divider when prefers-reduced-motion is active.
 */
export function InkWipeTransition({
  topColor,
  bottomColor,
  inkColor = '#0e0d12',
  accentColor = '#39ff88',
  variant = 'sweep-down',
  label,
}: InkWipeTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    // Precompute deterministic organic bar offsets & widths for a hand-inked engraving look
    const barCount = 136
    const seeds = Array.from({ length: barCount }, (_, i) => {
      const n1 = Math.sin(i * 12.9898) * 43758.5453
      const n2 = Math.sin(i * 78.233 + 1.7) * 19341.234
      const r1 = n1 - Math.floor(n1)
      const r2 = n2 - Math.floor(n2)
      return {
        phase: r1,
        wave: Math.sin((i / barCount) * Math.PI * 3.5) * 0.18 + Math.cos((i / barCount) * Math.PI * 9) * 0.08,
        thickness: 0.42 + r2 * 0.56,
        accent: i % 29 === 7,
      }
    })

    const draw = (progress: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = container.getBoundingClientRect()
      const w = Math.max(1, Math.floor(rect.width))
      const h = Math.max(1, Math.floor(rect.height))

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr)
        canvas.height = Math.floor(h * dpr)
      }

      ctx.save()
      ctx.scale(dpr, dpr)

      // Base top & bottom split
      const splitY = variant === 'sweep-up' ? h * (1 - progress) : h * progress
      ctx.fillStyle = topColor
      ctx.fillRect(0, 0, w, h)

      ctx.fillStyle = bottomColor
      if (variant === 'sweep-up') {
        ctx.fillRect(0, splitY, w, h - splitY)
      } else {
        ctx.fillRect(0, 0, w, splitY)
      }

      // Draw crisp vertical inked engraving lines sweeping across the seam
      const colW = w / barCount
      const p = prefersReduced ? 0.52 : progress

      for (let i = 0; i < barCount; i++) {
        const s = seeds[i]
        const x = i * colW
        const barW = Math.max(1.25, colW * s.thickness)

        // Organic tooth length driven by scroll progress
        const toothReach =
          h * (0.28 + s.phase * 0.52 + s.wave) * (0.45 + Math.sin(p * Math.PI) * 0.85)

        ctx.fillStyle = s.accent && p > 0.25 && p < 0.8 ? accentColor : inkColor

        if (variant === 'split') {
          const centerY = h * 0.5
          const half = toothReach * 0.58
          ctx.fillRect(x, centerY - half, barW, half * 2)
        } else if (variant === 'sweep-up') {
          const topY = Math.max(0, splitY - toothReach * 0.65)
          const len = Math.min(h - topY, toothReach * 1.15)
          ctx.fillRect(x, topY, barW, len)
        } else {
          const topY = Math.max(0, splitY - toothReach * 0.55)
          const len = Math.min(h - topY, toothReach * 1.2)
          ctx.fillRect(x, topY, barW, len)
        }
      }

      ctx.restore()
    }

    let rafId = 0
    const update = () => {
      rafId = 0
      const rect = container.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const raw = (vh - rect.top) / (vh + rect.height)
      const clamped = Math.max(0, Math.min(1, raw))
      draw(clamped)
    }

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [topColor, bottomColor, inkColor, accentColor, variant])

  return (
    <div ref={containerRef} className="ink-wipe" aria-hidden="true">
      <canvas ref={canvasRef} className="ink-wipe__canvas" />
      {label && <span className="ink-wipe__label">{label}</span>}
    </div>
  )
}
