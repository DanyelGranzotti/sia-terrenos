import { NextRequest, NextResponse } from "next/server";
import { RegistrationResponse } from "../../types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nome, email } = body;

    if (!nome || !email) {
      return NextResponse.json(
        { error: "Nome e e-mail são obrigatórios" },
        { status: 400 },
      );
    }

    const webhookUrl = `${process.env.WEBHOOK_URL}/cadastrar-corretor`;

    if (!webhookUrl) {
      console.error("WEBHOOK_URL não está configurada");
      return NextResponse.json(
        { error: "Configuração do webhook não encontrada" },
        { status: 500 },
      );
    }

    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, email }),
    });

    if (n8nResponse.status === 409) {
      return NextResponse.json(
        { error: "E-mail já cadastrado" },
        { status: 409 },
      );
    }

    if (!n8nResponse.ok) {
      throw new Error(`N8N retornou status ${n8nResponse.status}`);
    }

    const data: RegistrationResponse = await n8nResponse.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Erro ao processar requisição:", error);
    return NextResponse.json(
      { error: "Erro ao processar a solicitação. Tente novamente." },
      { status: 500 },
    );
  }
}
