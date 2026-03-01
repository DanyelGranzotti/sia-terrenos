"use client";

import { Button, Paper, Stepper, TextInput, Textarea } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconMail, IconUser } from "@tabler/icons-react";
import { useState } from "react";
import { useSubmitLandForm } from "../hooks/useSubmitLandForm";
import { ApiResponse, FormData, formSchema } from "../types";

interface LandFormProps {
  onSuccess: (response: ApiResponse, formData: FormData) => void;
  externalPending?: boolean;
  externalStep?: number;
}

export function LandForm({
  onSuccess,
  externalPending = false,
  externalStep = 0,
}: LandFormProps) {
  const [processingStep, setProcessingStep] = useState(0);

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
    setProcessingStep(1);

    setTimeout(() => setProcessingStep(2), 800);

    mutate(values, {
      onSuccess: (data) => {
        setProcessingStep(3);
        setTimeout(() => {
          onSuccess(data, values);
          if (!data.requerCadastro) {
            form.reset();
          }
          setTimeout(() => setProcessingStep(0), 2000);
        }, 800);
      },
      onError: () => {
        setProcessingStep(0);
      },
    });
  };

  return (
    <Paper shadow="md" p="xl" radius="lg" className="max-w-2xl mx-auto">
      {(isPending || externalPending) && (
        <Stepper
          active={externalPending ? externalStep : processingStep}
          size="sm"
          className="mb-8"
          orientation="horizontal"
        >
          <Stepper.Step
            label="Validação"
            loading={(externalPending ? externalStep : processingStep) === 1}
          />
          <Stepper.Step
            label="Análise"
            loading={(externalPending ? externalStep : processingStep) === 2}
          />
          <Stepper.Step label="Concluído" />
        </Stepper>
      )}

      <form onSubmit={form.onSubmit(handleSubmit)} className="space-y-4">
        <TextInput
          label="Nome completo"
          placeholder="Seu nome"
          leftSection={<IconUser size={16} />}
          key={form.key("nome")}
          {...form.getInputProps("nome")}
          size="md"
          disabled={isPending || externalPending}
        />

        <TextInput
          label="E-mail"
          placeholder="seu@email.com"
          leftSection={<IconMail size={16} />}
          key={form.key("email")}
          {...form.getInputProps("email")}
          type="email"
          size="md"
          disabled={isPending || externalPending}
        />

        <Textarea
          label="Descrição do terreno"
          placeholder="Descreva localização, tamanho, características..."
          key={form.key("descricao")}
          {...form.getInputProps("descricao")}
          minRows={4}
          size="md"
          disabled={isPending || externalPending}
        />

        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={isPending || externalPending}
          className="mt-6"
        >
          Enviar para Análise
        </Button>
      </form>
    </Paper>
  );
}
