import { Navbar } from "@/components/navbar"
import { FarmHeroCarousel } from "@/components/FarmHeroCarousel"
import { HeroSection } from "@/components/hero-section"
import { ProductsSection } from "@/components/products-section"
import { ExpertiseSection } from "@/components/expertise-section"
import { EnquirySection } from "@/components/enquiry-section"
import { Footer } from "@/components/footer"
import { MolecularBackground } from "@/components/molecular-background"

export default function Home() {
  return (
    <main className="relative min-h-screen snap-y snap-mandatory overflow-y-scroll">
      <MolecularBackground />

      <div className="relative z-10">
        <Navbar />
{/* <section id="hero-carousel" className="relative w-full pt-[96px] h-[calc(85vh+96px)]">
  <FarmHeroCarousel />
</section>

        <section id="home" className="relative min-h-screen overflow-hidden scroll-mt-[96px]">
          
          <HeroSection />
        </section>

        <section id="products" className="snap-start pt-20">
          <ProductsSection />
        </section>

        <section id="expertise" className="snap-start pt-20">
          <ExpertiseSection />
        </section>

        <section id="enquiry" className="snap-start pt-20">
          <EnquirySection />
        </section>

        <section id="contact" className="snap-start pt-20">
          <Footer />
        </section> */}

        {/* FARM CAROUSEL — NO home id */}
        {/* <section
          id="hero-carousel"
          className="relative w-full pt-[96px] h-[calc(85vh+96px)]"
        >
          <FarmHeroCarousel />
        </section> */}
{/* <FarmHeroCarousel /> */}

        {/* HOME (ONLY ONE home id) */}
        <section
          id="home"
          className="relative py-15 min-h-screen overflow-hidden scroll-mt-[96px]"
        >
          <HeroSection />
        </section>

        

        {/* PRODUCTS */}
        <section
          id="products"
          className="relative scroll-mt-[96px]"
        >
          <ProductsSection />
        </section>

        {/* EXPERTISE */}
        <section
          id="expertise"
          className="relative bg-secondary/30 scroll-mt-[96px]"
        >
          <ExpertiseSection />
        </section>

        {/* ENQUIRY */}
        <section
          id="enquiry"
          className="relative bg-secondary/50 py-20 scroll-mt-[96px]">
          <EnquirySection />
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-[96px]"
        >
          <Footer />
        </section>

      </div>
    </main>
  )
}
