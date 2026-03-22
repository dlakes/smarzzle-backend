import * as nodemailer from 'nodemailer';
import hbs from 'nodemailer-express-handlebars';
import * as path from 'path';

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  secure: false,
  auth: {
    user: process.env.MAIL_USERNAME,
    pass: process.env.MAIL_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

const viewsPath = path.join(
  process.cwd(),
  'apps/notifications/src/mailer/views',
);

transporter.use(
  'compile',
  hbs({
    viewEngine: {
      extname: '.hbs',
      layoutsDir: viewsPath,
      defaultLayout: 'activation',
    },
    viewPath: viewsPath,
    extName: '.hbs',
  }),
);

export const sendPasswordResetMail = async (options: any) => {
  const message = {
    from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
    to: options.email,
    subject: 'Password Reset',
    template: 'passwordreset',
    context: options,
  };

  console.log(message);

  const info = await transporter.sendMail(message);
  console.log(info.messageId);
  return info;
};
