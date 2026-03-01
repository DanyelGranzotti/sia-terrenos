"use client";

import { Badge, Button, Group, Paper, Stack, Text } from "@mantine/core";
import {
  IconAlertCircle,
  IconCheck,
  IconInfoCircle,
} from "@tabler/icons-react";
import { ApiResponse } from "../types";
import { capitalize, formatCurrency } from "../utils/formatters";

interface FeedbackCardProps {
  response: ApiResponse;
  onNewSubmission: () => void;
}

export function FeedbackCard({ response, onNewSubmission }: FeedbackCardProps) {
  const isSuccess = response.status === "success";
  const requerCadastro = response.requerCadastro === true;

  return (
    <Paper shadow="lg" p="xl" radius="lg" className="max-w-2xl mx-auto">
      <Stack gap="lg">
        <Group justify="space-between" align="center">
          <Badge
            size="lg"
            color={isSuccess ? "green" : requerCadastro ? "orange" : "blue"}
            leftSection={
              isSuccess ? (
                <IconCheck size={16} />
              ) : requerCadastro ? (
                <IconAlertCircle size={16} />
              ) : (
                <IconInfoCircle size={16} />
              )
            }
          >
            {isSuccess
              ? "Análise Concluída"
              : requerCadastro
                ? "Cadastro Necessário"
                : "Informação"}
          </Badge>
        </Group>

        <Text size="lg" fw={500}>
          {response.mensagem}
        </Text>

        {response.detalhes && (
          <Paper p="md" radius="md" className="bg-slate-50">
            <Stack gap="xs">
              <Text size="sm" c="dimmed">
                Detalhes da Análise:
              </Text>
              <Group gap="md">
                <div>
                  <Badge
                    color={
                      response.detalhes.prioridade === "Alta"
                        ? "red"
                        : response.detalhes.prioridade === "Média"
                          ? "yellow"
                          : "blue"
                    }
                    size="sm"
                  >
                    {response.detalhes.prioridade}
                  </Badge>
                </div>
                <div>
                  <Text size="xs" c="dimmed">
                    Cidade
                  </Text>
                  <Text size="sm" fw={600}>
                    {capitalize(response.detalhes.cidade)}
                  </Text>
                </div>
                <div>
                  <Text size="xs" c="dimmed">
                    Valor por m²
                  </Text>
                  <Text size="sm" fw={600}>
                    {formatCurrency(response.detalhes.valor_por_m2)}
                  </Text>
                </div>
              </Group>
            </Stack>
          </Paper>
        )}

        <Button onClick={onNewSubmission} fullWidth size="lg" variant="light">
          Nova Submissão
        </Button>
      </Stack>
    </Paper>
  );
}
