"use client"

import { useEffect, useRef, useState } from "react"
import { FlaskConical, Leaf, ShieldCheck, Globe } from "lucide-react"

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

const capabilities = [
  {
    icon: Leaf,
    title: "Extraction & Isolation",
    description:
      "Advanced techniques for extracting and isolating active pharmaceutical ingredients from botanical sources with high yield and purity.",
  },
  {
    icon: FlaskConical,
    title: "Purification & Synthesis",
    description:
      "Precision reaction chemistry and purification processes to deliver pharmaceutical-grade compounds at commercial scale.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Compliance",
    description:
      "Rigorous quality management systems aligned with ICH Q7 GMP guidelines, ensuring every batch meets international standards.",
  },
  {
    icon: Globe,
    title: "Global Healthcare Partner",
    description:
      "Positioned as a reliable supplier to global pharmaceutical companies, not just a vendor but a strategic manufacturing partner.",
  },
]

const regulatoryRoadmap = [
  { label: "CEP", description: "Certificate of Suitability (Europe)" },
  { label: "PIC/S", description: "Pharmaceutical Inspection Convention" },
  { label: "ANVISA", description: "Brazilian Health Regulatory Agency" },
  { label: "EDQM", description: "European Directorate for the Quality of Medicines" },
]

export function ExpertiseSection() {
  const { ref: sectionRef, inView } = useInView()

  return (
    <section id="expertise" className="relative bg-secondary/30 py-24">
      <div
        ref={sectionRef}
        className={`relative z-10 mx-auto max-w-6xl px-6 transition-all duration-700 ${inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
      >
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="mb-3 inline-flex items-center gap-2">
            <div className="h-px w-8 bg-accent" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{"R&D Excellence"}</span>
            <div className="h-px w-8 bg-accent" />
          </div>
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            <span className="text-balance">Our Scientific Expertise</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Ajmera Life Science bridges botanical purity with pharmaceutical precision, specializing in extraction, isolation, purification, and reaction chemistry.
          </p>
        </div>

        {/* Highlighted quote */}
        <div className="mx-auto mb-16 max-w-3xl border-l-4 border-accent bg-card px-8 py-6">
          <p className="text-lg font-semibold text-primary italic text-center">
            {"\"Innovation Rooted in Nature, Validated by Science.\""}
          </p>
        </div>

        {/* Capability cards */}
        {/* <div className="mb-16 grid gap-6 md:grid-cols-2">
          {capabilities.map((cap, i) => (
            <div
              key={i}
              className="group flex gap-5 rounded-sm border border-border bg-card p-6 transition-all hover:border-primary/20 hover:shadow-md"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-sm bg-primary/10">
                <cap.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-base font-bold text-foreground">{cap.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{cap.description}</p>
              </div>
            </div>
          ))}
        </div> */}

        {/* Scientific Capability Pillars – Timeline Layout */}
<div className="relative mb-28">

  {/* Vertical spine */}
  <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-primary/20" />

  <div className="space-y-24">
    {capabilities.map((cap, i) => {
      const isLeft = i % 2 === 0

      return (
        <div
          key={i}
          className={`relative flex items-start ${
            isLeft ? "justify-start" : "justify-end"
          }`}
        >
          {/* Content */}
          <div
            className={`w-full max-w-xl ${
              isLeft ? "pr-16 text-right" : "pl-16 text-left"
            }`}
          >
            <h3 className="text-xl font-semibold text-foreground">
              {cap.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {cap.description}
            </p>
          </div>

          {/* Icon on spine */}
          <div className="absolute left-1/2 top-1 -translate-x-1/2">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-md hover:shadow-[0_0_0_6px_rgba(34,197,94,0.15)]
transition-all duration-300">
              <cap.icon className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
        </div>
      )
    })}
  </div>
</div>



        {/* Regulatory Roadmap */}
        <div>
          <h3 className="mb-2 text-center text-lg font-bold text-foreground">
            Regulatory Roadmap (Hyoscine)
          </h3>
          <p className="mb-8 text-center text-sm text-muted-foreground">
            Strategic filings planned for key global regulatory bodies
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {regulatoryRoadmap.map((item, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-sm border border-border bg-card p-5 text-center transition-all hover:border-primary/20"
              >
                <div className="mb-2 text-2xl font-bold text-primary">{item.label}</div>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                {/* Decorative hex corner */}
                <div className="absolute -right-3 -top-3 h-10 w-10 rounded-sm bg-primary/5" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
