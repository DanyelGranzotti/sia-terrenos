import { z } from "zod";

export const formSchema = z.object({
  nome: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.email("E-mail inválido"),
  descricao: z.string().min(10, "Descrição deve ter no mínimo 10 caracteres"),
});

export type FormData = z.infer<typeof formSchema>;

export interface ApiResponse {
  status: "success" | "info";
  mensagem: string;
  requerCadastro?: boolean;
  detalhes?: {
    cidade: string;
    valor_por_m2: number;
    area_m2: number;
    prioridade: "Alta" | "Média" | "Baixa";
  };
}

export interface RegistrationData {
  nome: string;
  email: string;
}

export interface RegistrationResponse {
  cadastrado: boolean;
}
