import { NextResponse } from 'next/server';

import nodemailer from "nodemailer";

export async function POST(req: Request) {

  const { name, email, message } = await req.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: `"Portfólio RRC" <${process.env.EMAIL_USER}>`,
    to: email,
    cc: process.env.EMAIL_USER,
    subject: "Recebemos sua mensagem",
    html: `
  <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: auto;">
  
  <h2 style="color: #2c3e50;">Olá ${name}, 👋</h2>

  <p>
    Muito obrigado por entrar em contato! Ficamos felizes em receber sua mensagem.
  </p>

  <p>
    Recebemos o seguinte conteúdo:
  </p>

  <blockquote style="background:#f5f5f5; padding:15px; border-left:4px solid #3498db; margin:20px 0; font-style: italic;">
    ${message}
  </blockquote>

  <p>
    Nossa equipe irá analisar sua mensagem e retornaremos para você o mais breve possível.
  </p>

  <p>
    Caso precise complementar alguma informação, basta responder este e-mail.
  </p>

  <br/>

  <p style="margin-top:20px;">
    Atenciosamente,<br>
    <strong>Equipe RRC</strong>
  </p>

</div>
    `
  };

  await transporter.sendMail(mailOptions);

  return NextResponse.json({ success: true });

}
