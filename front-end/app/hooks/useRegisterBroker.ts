import { useMutation } from "@tanstack/react-query";
import { RegistrationData, RegistrationResponse } from "../types";

async function registerBroker(
  data: RegistrationData,
): Promise<RegistrationResponse> {
  const response = await fetch("/api/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar corretor");
  }

  return response.json();
}

export function useRegisterBroker() {
  return useMutation({
    mutationFn: registerBroker,
  });
}
