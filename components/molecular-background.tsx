"use client"

import { useEffect, useRef } from "react"

interface Dot {
  x: number
  y: number
  baseX: number
  baseY: number
  vx: number
  vy: number
  radius: number
  opacity: number
}

export function MolecularBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotsRef = useRef<Dot[]>([])
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = document.documentElement.scrollHeight
      initDots()
    }

    const initDots = () => {
      const dots: Dot[] = []
      const numDots = Math.floor((canvas.width * canvas.height) / 25000)

      for (let i = 0; i < numDots; i++) {
        const x = Math.random() * canvas.width
        const y = Math.random() * canvas.height
        dots.push({
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 2 + 1.5,
          opacity: Math.random() * 0.4 + 0.2,
        })
      }
      dotsRef.current = dots
    }

    const animate = () => {
      if (!ctx || !canvas) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const dots = dotsRef.current

      // Update positions
      for (const dot of dots) {
        dot.x += dot.vx
        dot.y += dot.vy

        // Gentle boundary bounce
        const dxFromBase = dot.x - dot.baseX
        const dyFromBase = dot.y - dot.baseY
        const distFromBase = Math.sqrt(dxFromBase * dxFromBase + dyFromBase * dyFromBase)

        if (distFromBase > 60) {
          dot.vx -= dxFromBase * 0.001
          dot.vy -= dyFromBase * 0.001
        }

        // Slight random drift
        dot.vx += (Math.random() - 0.5) * 0.02
        dot.vy += (Math.random() - 0.5) * 0.02

        // Speed limit
        const speed = Math.sqrt(dot.vx * dot.vx + dot.vy * dot.vy)
        if (speed > 0.5) {
          dot.vx *= 0.95
          dot.vy *= 0.95
        }
      }

      // Draw connections
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x
          const dy = dots[i].y - dots[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.12
            ctx.beginPath()
            ctx.strokeStyle = `rgba(212, 168, 67, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.moveTo(dots[i].x, dots[i].y)
            ctx.lineTo(dots[j].x, dots[j].y)
            ctx.stroke()
          }
        }
      }

      // Draw dots
      for (const dot of dots) {
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212, 168, 67, ${dot.opacity})`
        ctx.fill()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    resize()
    animate()

    window.addEventListener("resize", resize)

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  )
}
