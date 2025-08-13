require('dotenv').config();
const otpTemplate = require('./template/otp');
const welcomeTemplate = require('./template/welcome');
const recoverPasswordTemplate = require('./template/recoverPassword');

const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

const sendMail = async (
  toEmail = 'fernando.cortez@gmail.com',
  subject = 'Asunto',
  type = 'SIGNUP',
  data = {}
) => {
  try {
    if (process.env.ENVIRONMENT === 'DEV') {
      toEmail = process.env.TO_EMAIL_TEST || toEmail;
    }

    let htmlContext = '';

    switch (type) {
      case 'SIGNUP-OTP':
        htmlContext = await otpTemplate.generateHTML({
          otpCode: data.otpCode
        });
        break;
      case 'SIGNUP':
        htmlContext = await welcomeTemplate.generateHTML({
          name: data.name,
          email: toEmail,
        });
        break;

      case 'RECOVER_PASSWORD':
        htmlContext = await recoverPasswordTemplate.generateHTML({
          name: data.name,
          password: data.password,
        });
        break;

      default:
        htmlContext = '<p>Correo sin contenido</p>';
        break;
    }

    const result = await resend.emails.send({
      from: 'WePayly <noreply@wepayly.com>', // Asegúrate de que este remitente esté verificado en Resend
      to: toEmail,
      subject,
      html: htmlContext,
    });

    console.log('Correo enviado con Resend:', result);
    return result;
  } catch (error) {
    console.error('Error al enviar correo con Resend:', error);
    throw error;
  }
};

module.exports = {
  sendMail,
};
