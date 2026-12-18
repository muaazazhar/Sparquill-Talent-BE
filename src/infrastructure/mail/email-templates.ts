/**
 * Branded HTML email templates for Sparquill Talent.
 * Colors align with the shared design system: primary #0F7A5F, ink #16191D.
 */

const BRAND = {
  primary: '#0F7A5F',
  primaryHover: '#0B6650',
  ink: '#16191D',
  muted: '#5F6368',
  border: '#E3E1DB',
  bg: '#F7F6F2',
  surface: '#FFFFFF',
  success: '#2E8540',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function layout(options: {
  preheader: string;
  title: string;
  bodyHtml: string;
  ctaLabel?: string;
  ctaUrl?: string;
}): string {
  const cta =
    options.ctaLabel && options.ctaUrl
      ? `
      <tr>
        <td style="padding: 8px 0 28px;">
          <a href="${escapeHtml(options.ctaUrl)}"
             style="display:inline-block;background:${BRAND.primary};color:#ffffff;font-family:Host Grotesk,Helvetica,Arial,sans-serif;font-size:15px;font-weight:600;text-decoration:none;padding:12px 22px;border-radius:8px;">
            ${escapeHtml(options.ctaLabel)}
          </a>
        </td>
      </tr>`
      : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(options.title)}</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.bg};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(options.preheader)}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:${BRAND.bg};padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:${BRAND.surface};border:1px solid ${BRAND.border};border-radius:12px;overflow:hidden;">
          <tr>
            <td style="padding:28px 32px 12px;border-bottom:1px solid ${BRAND.border};">
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="width:36px;height:36px;border-radius:8px;background:${BRAND.primary};color:#fff;font-family:Host Grotesk,Helvetica,Arial,sans-serif;font-weight:700;font-size:14px;text-align:center;line-height:36px;">S</td>
                  <td style="padding-left:12px;font-family:Host Grotesk,Helvetica,Arial,sans-serif;font-size:18px;font-weight:700;color:${BRAND.ink};letter-spacing:-0.02em;">Sparquill Talent</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px 8px;font-family:Host Grotesk,Helvetica,Arial,sans-serif;font-size:22px;font-weight:700;color:${BRAND.ink};letter-spacing:-0.02em;">
              ${escapeHtml(options.title)}
            </td>
          </tr>
          <tr>
            <td style="padding:0 32px;font-family:Host Grotesk,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:${BRAND.muted};">
              ${options.bodyHtml}
            </td>
          </tr>
          ${cta}
          <tr>
            <td style="padding:8px 32px 28px;font-family:Host Grotesk,Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;color:${BRAND.muted};">
              If the button doesn’t work, copy and paste this link into your browser:<br />
              ${
                options.ctaUrl
                  ? `<a href="${escapeHtml(options.ctaUrl)}" style="color:${BRAND.primary};word-break:break-all;">${escapeHtml(options.ctaUrl)}</a>`
                  : ''
              }
            </td>
          </tr>
          <tr>
            <td style="padding:16px 32px 24px;border-top:1px solid ${BRAND.border};font-family:Host Grotesk,Helvetica,Arial,sans-serif;font-size:12px;color:${BRAND.muted};">
              © ${new Date().getFullYear()} Sparquill · Sparquill Talent<br />
              You’re receiving this because you have a Sparquill Talent account.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function verificationEmailTemplate(params: {
  firstName: string;
  verifyUrl: string;
}): { subject: string; html: string; text: string } {
  const firstName = escapeHtml(params.firstName || 'there');
  return {
    subject: 'Verify your Sparquill Talent email',
    html: layout({
      preheader: 'Confirm your email to activate your Sparquill Talent account.',
      title: 'Verify your email',
      bodyHtml: `<p style="margin:0 0 16px;color:${BRAND.ink};">Hi ${firstName},</p>
        <p style="margin:0 0 16px;">Welcome to Sparquill Talent. Confirm your email address to activate your account and start applying or hiring.</p>
        <p style="margin:0 0 8px;">This link expires in 24 hours.</p>`,
      ctaLabel: 'Verify email',
      ctaUrl: params.verifyUrl,
    }),
    text: `Hi ${params.firstName || 'there'},\n\nWelcome to Sparquill Talent. Verify your email:\n${params.verifyUrl}\n\nThis link expires in 24 hours.\n\n— Sparquill`,
  };
}

export function passwordResetEmailTemplate(params: {
  firstName: string;
  resetUrl: string;
}): { subject: string; html: string; text: string } {
  const firstName = escapeHtml(params.firstName || 'there');
  return {
    subject: 'Reset your Sparquill Talent password',
    html: layout({
      preheader: 'Reset your Sparquill Talent password securely.',
      title: 'Reset your password',
      bodyHtml: `<p style="margin:0 0 16px;color:${BRAND.ink};">Hi ${firstName},</p>
        <p style="margin:0 0 16px;">We received a request to reset your Sparquill Talent password. Use the button below to choose a new one.</p>
        <p style="margin:0 0 8px;">This link expires in 1 hour. If you didn’t ask for this, you can ignore this email.</p>`,
      ctaLabel: 'Reset password',
      ctaUrl: params.resetUrl,
    }),
    text: `Hi ${params.firstName || 'there'},\n\nReset your Sparquill Talent password:\n${params.resetUrl}\n\nThis link expires in 1 hour.\n\n— Sparquill`,
  };
}

export function welcomeEmailTemplate(params: {
  firstName: string;
  dashboardUrl: string;
}): { subject: string; html: string; text: string } {
  const firstName = escapeHtml(params.firstName || 'there');
  return {
    subject: 'Welcome to Sparquill Talent',
    html: layout({
      preheader: 'Your Sparquill Talent account is ready.',
      title: 'You’re verified',
      bodyHtml: `<p style="margin:0 0 16px;color:${BRAND.ink};">Hi ${firstName},</p>
        <p style="margin:0 0 16px;">Your email is confirmed. You’re all set to use Sparquill Talent — browse roles, apply, or manage your hiring pipeline.</p>
        <p style="margin:0 0 8px;color:${BRAND.success};font-weight:600;">Account status: Active</p>`,
      ctaLabel: 'Open Sparquill Talent',
      ctaUrl: params.dashboardUrl,
    }),
    text: `Hi ${params.firstName || 'there'},\n\nYour Sparquill Talent email is verified. Open the app: ${params.dashboardUrl}\n\n— Sparquill`,
  };
}
