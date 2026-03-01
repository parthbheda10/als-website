"use client"

import { useEffect, useRef, useState } from "react"
import { HexagonBackground } from "./hexagon-background"

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

const currentProducts = [
  {
    name: "Hyoscine Butylbromide / Scopolamine Butylbromide",
    pharmacopoeia: "IP / BP / EP",
  },
  {
    name: "Hyoscine Hydrobromide / Scopolamine Hydrobromide",
    pharmacopoeia: "IP / BP / EP",
  },
  {
    name: "Hyoscine",
    pharmacopoeia: "BP / EP",
  },
]

const regulatoryStatus = [
  { label: "GMP", status: "Available" },
  { label: "DMF", status: "Under Process" },
  { label: "WHO", status: "Under Process" },
]

const developmentProducts = [
  "Scopine Hydrochloride",
  "Scopine Di (2-Thienyl) Glycolate",
  "Hyoscyamine Sulfate",
  "Hyoscyamine Hydrobromide",
  "Methscopolamine",
  "Norhyoscyamine",
  "Ursodeoxycholic Acid",
  "Lumefantrine",
  "Artemether",
  "Alpha-Beta Arteether",
  "Azithromycin",
  "Levofloxacin",
  "Ofloxacin",
]

export function ProductsSection() {
  const { ref: sectionRef, inView } = useInView()

  return (
    <section id="products" className="relative py-24">
      <HexagonBackground />

      <div
        ref={sectionRef}
        className={`relative z-10 mx-auto max-w-6xl px-6 transition-all duration-700 ${inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
      >
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="mb-3 inline-flex items-center gap-2">
            <div className="h-px w-8 bg-accent" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Pharmaceutical APIs</span>
            <div className="h-px w-8 bg-accent" />
          </div>
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            <span className="text-balance">Our Products</span>
          </h2>
        </div>

        {/* Hyoscine Products - Molecular Structures */}
        <div className="mb-16">
          <h3 className="mb-2 text-center text-xl font-bold text-primary md:text-2xl">
            Hyoscine Products
          </h3>
          <p className="mb-8 text-center text-sm text-muted-foreground">
            The current product range is:
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Hyoscine Butylbromide */}
            <div className="overflow-hidden rounded-sm border border-border bg-card">
              <div className="border-b border-border bg-primary/5 px-6 py-4">
                <h4 className="text-base font-bold text-primary">Hyoscine Butylbromide</h4>
                <p className="text-xs text-muted-foreground">(Scopolamine Butylbromide)</p>
              </div>
              <div className="flex items-center justify-center p-6">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6rmH7lXrdrbi8elCZF3iZMJVmSDoXJ.png"
                  alt="Chemical structure of Hyoscine Butylbromide (Scopolamine Butylbromide)"
                  className="h-auto max-h-64 w-full object-contain"
                />
              </div>
            </div>

            {/* Hyoscine Hydrobromide */}
            <div className="overflow-hidden rounded-sm border border-border bg-card">
              <div className="border-b border-border bg-primary/5 px-6 py-4">
                <h4 className="text-base font-bold text-primary">Hyoscine Hydrobromide</h4>
                <p className="text-xs text-muted-foreground">(Scopolamine Hydrobromide)</p>
              </div>
              <div className="flex items-center justify-center p-6">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dmH1ZYZ49p0L9rZAQCQScmNaj7G5UF.png"
                  alt="Chemical structure of Hyoscine Hydrobromide (Scopolamine Hydrobromide) trihydrate"
                  className="h-auto max-h-64 w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Current Manufacturing Products */}
        <div className="mb-16">
          <h3 className="mb-2 text-lg font-bold text-foreground">
            Current Manufacturing Products
          </h3>
          <p className="mb-6 text-sm text-muted-foreground">
            Phytopharmaceutical (APIs Derived from Plant Sources)
          </p>

          <div className="overflow-hidden rounded-sm border border-border bg-card">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-primary/5">
                  <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-primary">
                    Product
                  </th>
                  <th className="hidden px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-primary md:table-cell">
                    Pharmacopoeia
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentProducts.map((product, i) => (
                  <tr key={i} className="border-b border-border/50 last:border-b-0 transition-colors hover:bg-secondary/50">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-foreground">{product.name}</span>
                      <span className="mt-1 block text-xs text-muted-foreground md:hidden">
                        {product.pharmacopoeia}
                      </span>
                    </td>
                    <td className="hidden px-6 py-4 text-sm text-muted-foreground md:table-cell">
                      {product.pharmacopoeia}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Regulatory Status */}
          <div className="mt-6 flex flex-wrap gap-4">
            {regulatoryStatus.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-sm border border-border bg-card px-5 py-3"
              >
                <span className="text-sm font-bold text-primary">{item.label}</span>
                <div className="h-4 w-px bg-border" />
                <span className={`text-sm font-medium ${item.status === "Available" ? "text-primary" : "text-accent"}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* APIs Under Development */}
        <div>
          <h3 className="mb-2 text-lg font-bold text-foreground">
            APIs Under Development
          </h3>
          <p className="mb-6 text-sm text-muted-foreground">
            Expanding our portfolio with new plant-derived and synthetic APIs
          </p>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {developmentProducts.map((product, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-sm border border-border/50 bg-card px-4 py-3 transition-colors hover:border-primary/20 hover:bg-primary/5"
              >
                <div className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                <span className="text-sm text-foreground">{product}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
