import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { company, email, message } = await req.json();

    if (!company || !email) {
      return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
    }

    const zapierUrl = process.env.ZAPIER_WEBHOOK_URL;

    if (!zapierUrl) {
      throw new Error("ZAPIER_WEBHOOK_URL no definida");
    }

    await fetch(zapierUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company, email, message }),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("ERROR API FORM:", error);
    return NextResponse.json({ error: "Error enviando formulario" }, { status: 500 });
  }
}
