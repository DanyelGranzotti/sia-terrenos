"use client";

import { Button, Paper, TextInput, Textarea } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconMail, IconUser } from "@tabler/icons-react";
import { useSubmitLandForm } from "../hooks/useSubmitLandForm";
import { ApiResponse, FormData, formSchema } from "../types";

interface LandFormProps {
  onSuccess: (response: ApiResponse, formData: FormData) => void;
}

export function LandForm({ onSuccess }: LandFormProps) {
  const form = useForm<FormData>({
    mode: "uncontrolled",
    initialValues: {
      nome: "",
      email: "",
      descricao: "",
    },
    validate: (values) => {
      const result = formSchema.safeParse(values);
      if (!result.success) {
        return result.error.issues.reduce(
          (acc, issue) => ({
            ...acc,
            [issue.path[0]]: issue.message,
          }),
          {},
        );
      }
      return {};
    },
  });

  const { mutate, isPending } = useSubmitLandForm();

  const handleSubmit = (values: FormData) => {
    mutate(values, {
      onSuccess: (data) => {
        onSuccess(data, values);
        if (!data.requerCadastro) {
          form.reset();
        }
      },
    });
  };

  return (
    <Paper shadow="md" p="xl" radius="lg" className="max-w-2xl mx-auto">
      <form onSubmit={form.onSubmit(handleSubmit)} className="space-y-4">
        <TextInput
          label="Nome completo"
          placeholder="Seu nome"
          leftSection={<IconUser size={16} />}
          key={form.key("nome")}
          {...form.getInputProps("nome")}
          size="md"
          disabled={isPending}
        />

        <TextInput
          label="E-mail"
          placeholder="seu@email.com"
          leftSection={<IconMail size={16} />}
          key={form.key("email")}
          {...form.getInputProps("email")}
          type="email"
          size="md"
          disabled={isPending}
        />

        <Textarea
          label="Descrição do terreno"
          placeholder="Descreva localização, tamanho, características..."
          key={form.key("descricao")}
          {...form.getInputProps("descricao")}
          minRows={4}
          size="md"
          disabled={isPending}
        />

        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={isPending}
          className="mt-6"
        >
          Enviar para Análise
        </Button>
      </form>
    </Paper>
  );
}
