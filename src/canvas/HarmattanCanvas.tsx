import { useEffect, useRef } from 'react'

const BG = '#1C1411'
const DUST = 'rgba(241,231,214,0.42)'
const FADE = 'rgba(28,20,17,0.12)'
/** The Harmattan blows from the north-east: particles drift west-south-west. */
const WIND = Math.PI + 0.32

interface Particle {
  x: number
  y: number
  speed: number
}

/**
 * Wind-blown dust drifting across a flat sun disc. The pointer stirs a small whirl.
 * Pauses when off-screen or in a hidden tab; draws a single still frame for reduced motion.
 */
export function HarmattanCanvas({ sun = '#E2622F' }: { sun?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const host = canvas.parentElement ?? canvas
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const mouse = { x: 0, y: 0, active: false, strength: 0 }
    let w = 0
    let h = 0
    let particles: Particle[] = []
    let raf = 0
    let visible = true
    let t = 0
    let last = performance.now()

    const spawn = () => {
      const n = Math.round(Math.min(900, (w * h) / 1500))
      particles = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        speed: 0.7 + Math.random() * 1.1,
      }))
    }

    const draw = (k: number) => {
      ctx.fillStyle = FADE
      ctx.fillRect(0, 0, w, h)

      const r = Math.min(w, h) * 0.2
      ctx.fillStyle = sun
      ctx.beginPath()
      // Keep the sun clear of the header (a fixed 64px bar on phones, about 80px otherwise).
      const narrow = w <= 640
      const cy = Math.max(h * 0.27, (narrow ? 64 : 80) + r + 32)
      ctx.arc(w * (narrow ? 0.74 : 0.8), cy, r, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = DUST
      ctx.lineWidth = 1
      ctx.beginPath()
      for (const p of particles) {
        const a = WIND + 0.55 * Math.sin(p.x * 0.0032 + t * 0.12) * Math.cos(p.y * 0.0041 - t * 0.09)
        let vx = Math.cos(a) * p.speed
        let vy = Math.sin(a) * p.speed
        if (mouse.strength > 0.01) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const d = Math.hypot(dx, dy) || 1
          if (d < 180) {
            const f = (1 - d / 180) * 2.2 * mouse.strength
            vx += (-dy / d) * f
            vy += (dx / d) * f
          }
        }
        const nx = p.x + vx * k
        const ny = p.y + vy * k
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(nx, ny)
        p.x = nx
        p.y = ny
        if (p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > h + 10) {
          if (Math.random() < 0.7) {
            p.x = w + 5
            p.y = Math.random() * h
          } else {
            p.x = Math.random() * w
            p.y = -5
          }
        }
      }
      ctx.stroke()
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = BG
      ctx.fillRect(0, 0, w, h)
      spawn()
      if (reduce) {
        for (let i = 0; i < 90; i++) {
          t = i / 60
          draw(1)
        }
      }
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = true
    }
    const onLeave = () => {
      mouse.active = false
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!visible || document.hidden || !w) return
      t += dt
      mouse.strength += ((mouse.active ? 1 : 0) - mouse.strength) * 0.05
      draw(dt * 60)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    io.observe(canvas)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    resize()
    if (!reduce) raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [sun])

  return <canvas ref={ref} className="hero__canvas" aria-hidden="true" />
}
