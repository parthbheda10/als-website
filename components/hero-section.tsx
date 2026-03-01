"use client"

import { useEffect, useRef, useState } from "react"
import { HexagonBackground } from "./hexagon-background"

// function HexImage({ src, alt, size = 200, delay = 0 }: { src: string; alt: string; size?: number; delay?: number }) {
//   const [visible, setVisible] = useState(false)
//   const ref = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     const timer = setTimeout(() => setVisible(true), delay)
//     return () => clearTimeout(timer)
//   }, [delay])

//   return (
//     <div
//       ref={ref}
//       className={`transition-all duration-700 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
//       style={{ width: size, height: size * 1.1547 }}
//     >
//       <div className="hex-clip relative h-full w-full overflow-hidden">
//         <img
//           src={src}
//           alt={alt}
//           className="h-full w-full object-cover"
//         />
//       </div>
//     </div>
//   )
// }

function HexImage({
  src,
  alt,
  size = 200,
  delay = 0,
  borderColor = "#8b5a2b", // brown
  borderOpacity = 0.9,
  borderWidth = 2,
}: {
  src: string
  alt: string
  size?: number
  delay?: number
  borderColor?: string
  borderOpacity?: number
  borderWidth?: number
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  const height = size * 1.1547

  return (
    <div
      className={`relative transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ width: size, height }}
    >
      {/* Hex border */}
      <div className="absolute inset-0 z-0">
        <HexOutline
          size={size}
          color={borderColor}
          opacity={borderOpacity}
          strokeWidth={borderWidth}
        />
      </div>

      {/* Image */}
      <div className="hex-clip relative z-10 h-full w-full overflow-hidden">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  )
}

function HexOutline({ size = 120, color = "#1a6b3c", opacity = 0.15, strokeWidth = 2 }: {
  size?: number
  color?: string
  opacity?: number
  strokeWidth?: number
}) {
  const h = size * 1.1547
  const cx = size / 2
  const cy = h / 2
  const r = size / 2

  const points = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 6
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`
  }).join(" ")

  return (
    <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`} className="absolute" style={{ opacity }}>
      <polygon points={points} fill="none" stroke={color} strokeWidth={strokeWidth} />
    </svg>
  )
}

export function HeroSection() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <HexagonBackground />

      {/* Decorative hex outlines scattered */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-10 -left-10">
          <HexOutline size={200} opacity={0.06} strokeWidth={1.5} />
        </div>
        <div className="absolute top-20 right-20 hidden lg:block">
          <HexOutline size={160} opacity={0.08} strokeWidth={1.5} />
        </div>
        <div className="absolute bottom-32 left-16 hidden lg:block">
          <HexOutline size={100} opacity={0.06} strokeWidth={1} />
        </div>
        <div className="absolute right-0 bottom-0">
          <HexOutline size={250} opacity={0.04} strokeWidth={1.5} />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-20">
        {/* Main hero layout */}
        <div className="flex w-full flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">

          {/* Left: Branding & Text */}
          <div className={`flex-1 text-center transition-all duration-1000 lg:text-left ${visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
            {/* Company name */}
            {/* <div className="mb-8">
              <div className="mx-auto mb-6 flex items-center justify-center gap-5 lg:mx-0 lg:justify-start">
                <div className="flex h-24 w-24 items-center justify-center rounded-lg bg-primary shadow-xl lg:h-28 lg:w-28">
                  <span className="text-3xl font-black tracking-wider text-primary-foreground lg:text-4xl">ALS</span>
                </div>
                <div className="hidden lg:block">
                  <h1 className="text-4xl font-bold tracking-tight text-primary md:text-5xl lg:text-5xl">
                    <span className="text-balance">Ajmera<br />Life Science</span>
                  </h1>
                </div>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-primary md:text-5xl lg:hidden">
                <span className="text-balance">Ajmera Life Science</span>
              </h1>
              <p className="mt-3 text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground">
                Pharmaceuticals & Botanical Synthesis
              </p>
            </div> */}

            {/* Hero tagline */}
            {/* <p className="mx-auto mb-8 max-w-xl text-balance text-base leading-relaxed text-foreground/80 lg:mx-0 lg:text-lg">
              Delivering Botanical Synthesis Kinetics from Molecule Discovery to Commercial Manufacturing
            </p> */}

            {/* Highlighted product */}
            {/* <div className="mb-8 inline-flex items-center gap-3 rounded-sm border border-primary/20 bg-primary/5 px-5 py-3">
              <span className="text-sm font-medium text-foreground/70">Featured API:</span>
              <span className="text-2xl font-bold text-primary">Hyoscine</span>
            </div> */}

            <div className="mb-10 rounded-lg border border-primary/30 bg-gradient-to-r from-primary/10 to-primary/5 px-8 py-6 shadow-lg">
  <p className="text-sm uppercase tracking-widest text-muted-foreground">
    Flagship Active Pharmaceutical Ingredient
  </p>

  <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-primary md:text-5xl">
    Hyoscine
  </h2>

  <p className="mt-2 text-base text-foreground/70">
    High-purity botanical extraction with global regulatory compliance
  </p>
</div>


            {/* Trust statements */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="text-left">
                <div className="mb-1 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <h3 className="text-md leading-relaxed text-foreground/80 font-bold uppercase tracking-wider text-primary">Global Quality Standards</h3>
                </div>
                <p className="pl-3.5 text-base leading-relaxed text-muted-foreground">
                  Facilities and product quality comply with international regulatory requirements and GMP guidelines as per ICH Q7.
                </p>
              </div>
              <div className="text-left">
                <div className="mb-1 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <h3 className="text-md font-bold uppercase tracking-wider text-primary">{"Supply Chain & Quality"}</h3>
                </div>
                <p className="pl-3.5 text-base leading-relaxed text-muted-foreground">
                  Sourced from own farms and contract farmers ensuring consistent quality, reliable availability, and timely delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Hexagon image cluster */}
          <div className="relative flex flex-1 items-center justify-center">
            <div className="relative" style={{ width: 620, height: 640  }}>
              {/* Central large hexagon: Greenhouse irrigation close-up */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <HexImage src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-KpZfZCVHrKxZoPszj4BguUrpZHQubE.png" alt="Greenhouse cultivation of medicinal plants with irrigation system" size={300} delay={200} />
              </div>

              {/* Top-right: Shade net tunnel with organized seedlings */}
              <div className="absolute right-0 top-0">
                <HexImage src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-14%20at%2017.37.16-4cH1hCmfgsph4cU9qeQzwDLEJUloHU.jpeg" alt="Shade net nursery tunnel with rows of medicinal plant seedlings" size={180} delay={400} />
              </div>

              {/* Top-left: Seedling nursery trays */}
              <div className="absolute left-0 top-8">
                <HexImage src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-14%20at%2017.37.36-9SMXOnY6odNjMsf9lgUGoImxl1CkcW.jpeg" alt="Medicinal plant seedlings in nursery trays" size={170} delay={600} />
              </div>

              {/* Bottom-right: Lab/Manufacturing */}
              <div className="absolute bottom-4 right-4">
                <HexImage src="/images/lab.jpg" alt="Pharmaceutical extraction laboratory" size={190} delay={800} />
              </div>

              {/* Decorative hexagon outlines around the cluster */}
              <div className="absolute -bottom-6 left-8" aria-hidden="true">
                <HexOutline size={90} color="#d4a843" opacity={0.2} strokeWidth={1.5} />
              </div>
              <div className="absolute -right-4 top-1/2" aria-hidden="true">
                <HexOutline size={70} color="#1a6b3c" opacity={0.12} strokeWidth={1} />
              </div>

              {/* Green connecting line accents (SVG) */}
              <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                <line x1="160" y1="90" x2="240" y2="160" stroke="#1a6b3c" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.2" />
                <line x1="340" y1="120" x2="380" y2="280" stroke="#d4a843" strokeWidth="1.5" opacity="0.2" />
                <circle cx="160" cy="90" r="4" fill="#1a6b3c" opacity="0.4" />
                <circle cx="380" cy="280" r="4" fill="#d4a843" opacity="0.5" />
              </svg>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        {/* <div className={`mt-12 flex flex-col items-center gap-2 transition-all delay-1000 duration-700 ${visible ? "opacity-100" : "opacity-0"}`}>
          <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Scroll to explore</span>
          <div className="h-8 w-px bg-primary/30" />
        </div> */}
      </div>
    </section>
  )
}
