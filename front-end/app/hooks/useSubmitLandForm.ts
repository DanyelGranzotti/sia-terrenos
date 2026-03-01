import { useMutation } from "@tanstack/react-query";
import { ApiResponse, FormData } from "../types";

async function submitLandForm(data: FormData): Promise<ApiResponse> {
  const response = await fetch("/api/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Erro ao enviar formulário");
  }

  return response.json();
}

export function useSubmitLandForm() {
  return useMutation({
    mutationFn: submitLandForm,
  });
}
