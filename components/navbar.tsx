"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Products", href: "#products", id: "products" },
  { label: "Expertise", href: "#expertise", id: "expertise" },
  { label: "Enquiry", href: "#enquiry", id: "enquiry" },
  { label: "Contact", href: "#contact", id: "contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  /* Scroll background change */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  /* Active section observer */
  useEffect(() => {
  const sections = navItems
    .map(item => document.getElementById(item.id))
    .filter(Boolean)

  if (!sections.length) return

  const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id)
      }
    })
  },
  {
    root: null,
    rootMargin: "-96px 0px -40% 0px",
    threshold: 0.15,
  }
)

  sections.forEach(section => observer.observe(section))
  return () => observer.disconnect()
}, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-md"
          : "bg-white/10 backdrop-blur-md"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => handleNavClick("#home")}
          className="flex items-center gap-4"
          aria-label="Go to homepage"
        >
          {/* <div
            className={`flex items-center justify-center rounded-md bg-primary shadow-lg transition-all ${
              scrolled ? "h-10 w-10" : "h-14 w-14"
            }`}
          >
            <span
              className={`font-black tracking-wider text-primary-foreground transition-all ${
                scrolled ? "text-sm" : "text-lg"
              }`}
            >
              ALS
            </span>
          </div> */}

          <div
  className={`relative flex items-center justify-center transition-all ${
    scrolled ? "h-18 w-18" : "h-25 w-25"
  }`}
>
  <img
    src="/images/logo.png"
    alt="Ajmera Life Science logo"
    className="h-full w-full object-contain"
  />
</div>

          <div className="flex flex-col">
            <span
              className={`font-bold tracking-tight text-primary transition-all ${
                scrolled ? "text-lg" : "text-2xl"
              }`}
            >
              Ajmera Life Science
            </span>
            <span
              className={`uppercase tracking-widest text-muted-foreground transition-all ${
                scrolled ? "text-[10px]" : "text-xs"
              }`}
            >
              Pharmaceuticals & Botanical Synthesis
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-10 md:flex">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.href)}
              className={`relative font-medium transition-all ${
                activeSection === item.id
                  ? "text-primary"
                  : "text-foreground/80 hover:text-primary"
              } ${scrolled ? "text-sm" : "text-base"}`}
            >
              {item.label}

              {/* {activeSection === item.id && (
                <span className="absolute -bottom-2 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-primary" />
              )} */}

              <span
  className={`absolute -bottom-2 left-1/2 h-[2px] w-6 
    -translate-x-1/2 rounded-full bg-primary
    transition-all duration-300 ease-out
    ${
      activeSection === item.id
        ? "scale-x-100 opacity-100"
        : "scale-x-0 opacity-0"
    }`}
  style={{ transformOrigin: "center" }}
/>
            </button>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="text-foreground md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card px-6 py-5 md:hidden">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.href)}
              className={`block w-full py-4 text-left font-medium transition-colors ${
                activeSection === item.id
                  ? "text-primary"
                  : "text-foreground/80 hover:text-primary"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
