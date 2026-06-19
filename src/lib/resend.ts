import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY || '';

export const isResendConfigured = !!resendApiKey && resendApiKey !== 're_your_api_key';

export const resend = isResendConfigured ? new Resend(resendApiKey) : null;

interface SendEmailParams {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactEmail({ name, email, subject, message }: SendEmailParams) {
  const toEmail = process.env.CONTACT_RECEIVER_EMAIL || 'youssefhany200610@gmail.com';
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  if (!isResendConfigured || !resend) {
    console.log("Resend is not configured. Logging contact email content:");
    console.log(`FROM: ${name} <${email}>`);
    console.log(`TO: ${toEmail}`);
    console.log(`SUBJECT: ${subject}`);
    console.log(`MESSAGE:\n${message}`);
    return { success: true, mocked: true };
  }

  try {
    const data = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `Portfolio Contact: ${subject || 'New Message'}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #0f172a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; margin-top: 0;">New Portfolio Message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
          <div style="background-color: #f8fafc; padding: 15px; border-radius: 6px; margin-top: 20px; border-left: 4px solid #cbd5e1;">
            <p style="white-space: pre-wrap; margin: 0; color: #334155; line-height: 1.6;">${message}</p>
          </div>
          <hr style="margin-top: 30px; border: 0; border-top: 1px solid #e2e8f0;" />
          <p style="font-size: 12px; color: #64748b; text-align: center;">Sent from Youssef Elboraey's Portfolio Website</p>
        </div>
      `
    });

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send email via Resend:", error);
    return { success: false, error };
  }
}
