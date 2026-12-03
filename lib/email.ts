import { Resend } from "resend"

interface EmailPayload {
  to: string
  subject: string
  html: string
}

/**
 * Sends an email using Resend when configured.
 * Email delivery is skipped in deployments without RESEND_API_KEY,
 * so the application can still build and run without an email provider.
 */
export async function sendEmail(payload: EmailPayload) {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.warn("RESEND_API_KEY is not configured; skipping email delivery.")
    return { success: false, skipped: true, reason: "email_provider_not_configured" }
  }

  const resend = new Resend(apiKey)
  const { to, subject, html } = payload

  try {
    const data = await resend.emails.send({
      from: "Open-Launch <noreply@open-launch.com>",
      to,
      subject,
      html,
    })

    return { success: true, data }
  } catch (error) {
    console.error("Failed to send email:", error)
    throw new Error("Failed to send email")
  }
}
