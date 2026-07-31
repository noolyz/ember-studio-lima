import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { studioInfo } from "@/data/site";

export const runtime = "nodejs";

interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  projectType: string;
  budget?: string;
  message: string;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const { name, email, company, projectType, budget, message } = body;

    if (!name?.trim() || !email?.trim() || !projectType?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "El email no es válido." },
        { status: 400 },
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;
    const contactTo =
      process.env.CONTACT_EMAIL_TO ?? studioInfo.email;

    if (!gmailUser || !gmailPass) {
      console.error("Faltan GMAIL_USER o GMAIL_APP_PASSWORD en .env.local");
      return NextResponse.json(
        {
          error:
            `El formulario aún no está configurado. Escríbenos a ${studioInfo.email}`,
        },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const text = [
      "Nueva consulta desde Ember Studio",
      "",
      `Nombre: ${name.trim()}`,
      `Email: ${email.trim()}`,
      company?.trim() ? `Empresa: ${company.trim()}` : null,
      `Tipo de proyecto: ${projectType.trim()}`,
      budget?.trim() ? `Presupuesto: ${budget.trim()}` : null,
      "",
      "Mensaje:",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    await transporter.sendMail({
      from: `"Ember Studio Web" <${gmailUser}>`,
      to: contactTo,
      replyTo: email.trim(),
      subject: `[Ember Studio] Nueva consulta — ${name.trim()}`,
      text,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error enviando email:", error);
    return NextResponse.json(
      { error: `No se pudo enviar el mensaje. Escríbenos a ${studioInfo.email} o intenta de nuevo.` },
      { status: 500 },
    );
  }
}
