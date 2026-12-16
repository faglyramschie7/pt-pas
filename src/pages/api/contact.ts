import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    let payload: Record<string, unknown>;

    if (contentType.includes('application/json')) {
      payload = (await request.json()) as Record<string, unknown>;
    } else {
      const formData = await request.formData();
      payload = Object.fromEntries(formData.entries());
    }

    // Honeypot spam trap: silently succeed if filled by a bot
    const honeypot = String(payload.website ?? '').trim();
    if (honeypot.length > 0) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const name = String(payload.name ?? '').trim();
    const email = String(payload.email ?? '').trim();
    const phone = String(payload.phone ?? '').trim();
    const service = String(payload.service ?? 'General Inquiry').trim();
    const message = String(payload.message ?? '').trim();
    const lang = String(payload.lang ?? 'en').trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      return new Response(
        JSON.stringify({
          ok: false,
          error:
            lang === 'id'
              ? 'Mohon lengkapi nama, alamat email yang valid, dan pesan Anda.'
              : 'Please fill in your name, a valid email address, and a message.',
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const apiKey = process.env.RESEND_API_KEY || import.meta.env.RESEND_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({
          ok: false,
          code: 'MISSING_API_KEY',
          error:
            lang === 'id'
              ? 'Layanan email belum dikonfigurasi. Silakan gunakan tombol Email atau WhatsApp di bawah.'
              : 'Email service is not configured yet. Please use the Email or WhatsApp option below.',
        }),
        {
          status: 503,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      import.meta.env.RESEND_FROM_EMAIL ||
      'PAS Consultancy <onboarding@resend.dev>';
    const toEmail =
      process.env.CONTACT_TO_EMAIL ||
      import.meta.env.CONTACT_TO_EMAIL ||
      'support@pas-pt.com';

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || '-');
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[PAS Consultancy] ${service} - ${name}`,
      text: [
        'New website inquiry from PAS Consultancy',
        '----------------------------------------',
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone || '-'}`,
        `Program: ${service}`,
        `Language: ${lang.toUpperCase()}`,
        '',
        'Message:',
        message,
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #0c1f3e;">
          <div style="background: #0c1f3e; padding: 24px 28px; border-radius: 16px 16px 0 0;">
            <p style="margin: 0; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #ee8d28; font-weight: 600;">
              PT Pancarona Amerta Strategy
            </p>
            <h1 style="margin: 6px 0 0; font-size: 20px; color: #ffffff; font-weight: 600;">
              New Website Inquiry
            </h1>
          </div>
          <div style="border: 1px solid #e5e7eb; border-top: 0; border-radius: 0 0 16px 16px; padding: 24px 28px; background: #ffffff;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #64748b; width: 140px;">Full Name</td>
                <td style="padding: 8px 0; font-weight: 600; color: #0c1f3e;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;">Email</td>
                <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #1e4fb3;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;">Phone / WhatsApp</td>
                <td style="padding: 8px 0; color: #0c1f3e;">${safePhone}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;">Program</td>
                <td style="padding: 8px 0; font-weight: 600; color: #ee8d28;">${safeService}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 16px; background: #f7faff; border-radius: 12px; border: 1px solid #e2e8f0;">
              <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b;">Message</p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #0c1f3e;">${safeMessage}</p>
            </div>
            <p style="margin: 20px 0 0; font-size: 12px; color: #94a3b8;">
              Reply directly to this email to respond to ${safeName}.
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      return new Response(
        JSON.stringify({
          ok: false,
          error:
            lang === 'id'
              ? 'Gagal mengirim email. Silakan coba lagi atau hubungi kami via WhatsApp.'
              : 'Failed to send email. Please try again or reach us via WhatsApp.',
        }),
        {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Unable to process inquiry right now. Please try again shortly.',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
