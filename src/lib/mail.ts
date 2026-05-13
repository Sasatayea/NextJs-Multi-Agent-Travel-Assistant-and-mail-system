import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  try {
    if (!resend) {
      console.error('❌ Resend Error: RESEND_API_KEY is missing');
      return { success: false, error: 'RESEND_API_KEY is missing' };
    }

    const { data, error } = await resend.emails.send({
      from: "AI Travel Assistant <onboarding@resend.dev>",
      to: to,
      subject: subject,
      html: html,
    });

    if (error) {
      console.error('❌ Resend Error:', error);
      return { success: false, error };
    }
    
    console.log('✅ Email Sent Successfully!', data?.id);
    return { success: true, data };
  } catch (err) {
    console.error('❌ Failed to send email:', err);
    return { success: false, error: err };
  }
}
