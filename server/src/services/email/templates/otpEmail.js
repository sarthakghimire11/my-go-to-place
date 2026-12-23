import { LIMITS } from '../../../config/constants.js';
import { bannerAttachment, layout } from './layout.js';

const COPY = {
  register: { subject: 'Verify your email', title: 'Your table is almost ready', intro: 'Enter this code to finish creating your account.' },
  reset: { subject: 'Reset your password', title: 'Let us get you back in', intro: 'Enter this code to choose a new password.' },
};

export function otpEmail(code, purpose) {
  const { subject, title, intro } = COPY[purpose];
  const minutes = LIMITS.otpTtlMinutes;
  const body = `
<p style="margin:0 0 24px;font-size:15px;line-height:22px;">${intro}</p>
<table role="presentation" align="center" cellpadding="0" cellspacing="0"><tr>
<td style="background:#6d0f1f;border:2px solid #c9a44c;border-radius:14px;padding:18px 20px 18px 32px;font-family:'Courier New',monospace;font-size:34px;font-weight:bold;letter-spacing:12px;color:#ffffff;">${code}</td>
</tr></table>
<p style="margin:22px 0 8px;font-size:13px;color:#c9a44c;">Expires in ${minutes} minutes &middot; works once</p>`;

  return {
    subject, // never put the code here: subjects show on lock screens
    text: `${intro}\n\nCode: ${code}\nExpires in ${minutes} minutes. We will never ask you to share it.`,
    html: layout({ preview: intro, title, body }),
    attachments: [bannerAttachment],
  };
}
