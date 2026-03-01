"use client"

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer id="contact" className="border-t border-border bg-primary py-16 text-primary-foreground">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Company info */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-foreground shadow-sm">
                {/* <span className="text-lg font-black tracking-wide text-primary">ALS</span> */}
                <img
    src="/images/logo.png"
    alt="Ajmera Life Science logo"
    className="h-full w-full object-contain"
  />
              </div>
              <div>
                <div className="text-lg font-bold text-primary-foreground">Ajmera Life Science</div>
                <div className="text-[10px] font-medium uppercase tracking-widest text-primary-foreground/60">
                  Pharmaceuticals
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-primary-foreground/70">
             Headquater Mumbai
            </p>
            <p className="text-sm leading-relaxed text-primary-foreground/70">
              Delivering Botanical Synthesis Kinetics from Molecule Discovery to Commercial Manufacturing.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-primary-foreground/60">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Our Products", href: "#products" },
                { label: "Scientific Expertise", href: "#expertise" },
                { label: "Business Enquiry", href: "#enquiry" },
              ].map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Compliance */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-primary-foreground/60">Compliance</h4>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
              <span>GMP Certified (ICH Q7)</span>
              <span>DMF: Under Process</span>
              <span>WHO: Under Process</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-primary-foreground/10 pt-6 text-center">
          <p className="text-xs text-primary-foreground/50">
            {"© 2026 Ajmera Life Science PVT LTD. All rights reserved. Pharmaceuticals | Phytopharmaceutical APIs | Botanical Synthesis"}
          </p>
        </div>
      </div>
    </footer>
  )
}
