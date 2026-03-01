import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

const ENQUIRY_EMAIL = "connect@als.co.in"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, company, phone, product, message } = body

    // Validation
    if (!name || !email || !product || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      )
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      )
    }

    // Send email via Resend
    const { error } = await resend.emails.send({
      from: "ALS Enquiry <onboarding@resend.dev>",
      to: [ENQUIRY_EMAIL],
      replyTo: email,
      subject: `New Business Enquiry: ${product} - from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #1a6b3c; padding: 20px; border-radius: 4px 4px 0 0;">
            <h1 style="color: #ffffff; margin: 0; font-size: 20px;">New Business Enquiry</h1>
            <p style="color: #ffffff; opacity: 0.8; margin: 5px 0 0; font-size: 13px;">Ajmera Life Science</p>
          </div>
          
          <div style="border: 1px solid #e5e5e5; border-top: none; padding: 24px; border-radius: 0 0 4px 4px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #666; font-size: 13px; width: 140px; vertical-align: top;">Name:</td>
                <td style="padding: 8px 0; font-size: 14px; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666; font-size: 13px; vertical-align: top;">Email:</td>
                <td style="padding: 8px 0; font-size: 14px;"><a href="mailto:${email}" style="color: #1a6b3c;">${email}</a></td>
              </tr>
              ${company ? `<tr>
                <td style="padding: 8px 0; color: #666; font-size: 13px; vertical-align: top;">Company:</td>
                <td style="padding: 8px 0; font-size: 14px;">${company}</td>
              </tr>` : ""}
              ${phone ? `<tr>
                <td style="padding: 8px 0; color: #666; font-size: 13px; vertical-align: top;">Phone:</td>
                <td style="padding: 8px 0; font-size: 14px;">${phone}</td>
              </tr>` : ""}
              <tr>
                <td style="padding: 8px 0; color: #666; font-size: 13px; vertical-align: top;">Product Interest:</td>
                <td style="padding: 8px 0; font-size: 14px; font-weight: 600; color: #1a6b3c;">${product}</td>
              </tr>
            </table>

            <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />

            <div>
              <p style="color: #666; font-size: 13px; margin: 0 0 8px;">Message:</p>
              <div style="background-color: #f9f9f5; padding: 16px; border-radius: 4px; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message}</div>
            </div>

            <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
            
            <p style="color: #999; font-size: 11px; margin: 0;">
              This enquiry was submitted via the Ajmera Life Science website. 
              You can reply directly to this email to respond to ${name}.
            </p>
          </div>
        </div>
      `,
    })

    if (error) {
      console.error("Resend error:", error)
      return NextResponse.json(
        { error: "Failed to send enquiry. Please try again later." },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("API error:", err)
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    )
  }
}
