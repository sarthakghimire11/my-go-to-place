import { bannerAttachment, layout } from './layout.js';

const message = 'Someone tried to sign up with this email. You already have an account: log in, or use "Forgot password".';

export const alreadyRegisteredEmail = () => ({
  subject: 'You already have an account',
  text: message,
  html: layout({
    preview: message,
    title: 'You are already on the list',
    body: `<p style="margin:0 0 24px;font-size:15px;line-height:22px;">${message}</p>`,
  }),
  attachments: [bannerAttachment],
});
