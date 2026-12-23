import { fileURLToPath } from 'node:url';

export const BANNER_CID = 'mgtp-banner';
export const bannerAttachment = {
  filename: 'banner.png',
  path: fileURLToPath(new URL('../assets/banner.png', import.meta.url)),
  cid: BANNER_CID,
};

/** Table layout and inline styles, because Gmail ignores most modern CSS and SVG. */
export const layout = ({ preview, title, body }) => `<!doctype html>
<html lang="en"><body style="margin:0;padding:0;background:#f3e9d6;">
<div style="display:none;max-height:0;overflow:hidden;">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3e9d6;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#151010;border-radius:18px;overflow:hidden;font-family:Helvetica,Arial,sans-serif;">
<tr><td><img src="cid:${BANNER_CID}" width="560" alt="My Go To Place" style="display:block;width:100%;height:auto;border:0;"></td></tr>
<tr><td style="padding:32px 32px 12px;text-align:center;color:#f3e9d6;">
<h1 style="margin:0 0 14px;font-family:Georgia,serif;font-weight:normal;font-size:28px;color:#e6c878;">${title}</h1>
${body}
</td></tr>
<tr><td style="padding:20px 32px 28px;text-align:center;border-top:1px solid #3a2a1c;color:#9d8f7c;font-size:12px;line-height:18px;">
We will never ask you to share a code. If you did not request this, you can ignore this email.
</td></tr>
</table></td></tr></table></body></html>`;
