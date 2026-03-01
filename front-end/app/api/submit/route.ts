import { NextRequest, NextResponse } from "next/server";
import { ApiResponse } from "../../types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nome, email, descricao } = body;

    if (!nome || !email || !descricao) {
      return NextResponse.json(
        {
          status: "info",
          mensagem: "Todos os campos são obrigatórios.",
        } as ApiResponse,
        { status: 400 },
      );
    }

    const webhookUrl = `${process.env.WEBHOOK_URL}/sia-terrenos`;

    if (!webhookUrl) {
      console.error("WEBHOOK_URL não está configurada");
      return NextResponse.json(
        {
          status: "info",
          mensagem: "Configuração do webhook não encontrada.",
        } as ApiResponse,
        { status: 500 },
      );
    }

    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, email, descricao }),
    });

    if (!n8nResponse.ok) {
      console.error(`N8N retornou status ${n8nResponse.status}`);
      throw new Error(`N8N retornou status ${n8nResponse.status}`);
    }

    const data: ApiResponse = await n8nResponse.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Erro ao processar requisição:", error);
    return NextResponse.json(
      {
        status: "info",
        mensagem: "Erro ao processar a solicitação. Tente novamente.",
      } as ApiResponse,
      { status: 500 },
    );
  }
}
