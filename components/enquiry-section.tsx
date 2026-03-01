"use client"

import { useState } from "react"
import { Send, CheckCircle, AlertCircle } from "lucide-react"

interface FormData {
  name: string
  email: string
  company: string
  phone: string
  product: string
  message: string
}

const initialForm: FormData = {
  name: "",
  email: "",
  company: "",
  phone: "",
  product: "",
  message: "",
}

const productOptions = [
  "Hyoscine Butylbromide (Scopolamine Butylbromide)",
  "Hyoscine Hydrobromide (Scopolamine Hydrobromide)",
  "Atropine Sulfate",
  "Caffeine Anhydrous",
  "Diosgenin",
  "Colchicine",
  "Vasicine HCl",
  "Berberine HCl",
  "Quinine Sulfate",
  "Other API / General Enquiry",
]

export function EnquirySection() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setErrorMsg("")

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to send enquiry")
      }

      setStatus("success")
      setForm(initialForm)
    } catch (err) {
      setStatus("error")
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    }
  }

  return (
    <section id="enquiry" className="relative border-t border-border bg-secondary/50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Get in Touch
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            <span className="text-balance">Business Enquiry</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Interested in our phytopharmaceutical APIs or contract manufacturing capabilities? Submit your enquiry and our team will respond within 24 hours.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          {status === "success" ? (
            <div className="rounded-sm border border-primary/20 bg-primary/5 p-10 text-center">
              <CheckCircle className="mx-auto mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 text-xl font-bold text-primary">Enquiry Submitted Successfully</h3>
              <p className="mb-6 text-sm text-muted-foreground">
                Thank you for your interest. Our team at Ajmera Life Science will review your enquiry and respond to you at the email provided within 24 hours.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="rounded-sm bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-sm border border-border bg-card p-8 shadow-sm">
              <div className="grid gap-5 md:grid-cols-2">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="rounded-sm border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                    Email Address <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="rounded-sm border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* Company */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="company" className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                    Company Name
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company"
                    className="rounded-sm border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="rounded-sm border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>

              {/* Product Interest */}
              <div className="mt-5 flex flex-col gap-1.5">
                <label htmlFor="product" className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                  Product of Interest <span className="text-destructive">*</span>
                </label>
                <select
                  id="product"
                  name="product"
                  required
                  value={form.product}
                  onChange={handleChange}
                  className="rounded-sm border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                >
                  <option value="">Select a product or API</option>
                  {productOptions.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="mt-5 flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                  Message <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements, quantities, specifications, or any questions..."
                  className="resize-none rounded-sm border border-input bg-background px-4 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>

              {/* Error message */}
              {status === "error" && (
                <div className="mt-4 flex items-center gap-2 rounded-sm border border-destructive/20 bg-destructive/5 px-4 py-3">
                  <AlertCircle className="h-4 w-4 shrink-0 text-destructive" />
                  <p className="text-sm text-destructive">{errorMsg}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                    Sending Enquiry...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Enquiry
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Your enquiry will be sent directly to our team at connect@als.co.in
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
