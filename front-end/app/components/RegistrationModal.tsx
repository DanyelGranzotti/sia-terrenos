"use client";

import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";

interface RegistrationModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
  email: string;
  loading?: boolean;
}

export function RegistrationModal({
  opened,
  onClose,
  onConfirm,
  email,
  loading = false,
}: RegistrationModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Cadastro Necessário"
      centered
      size="md"
    >
      <Stack gap="lg">
        <Group gap="sm">
          <IconAlertCircle size={24} className="text-orange-500" />
          <Text size="md" fw={500}>
            Corretor não cadastrado
          </Text>
        </Group>

        <Text size="sm" c="dimmed">
          O e-mail <strong>{email}</strong> não está cadastrado no sistema.
          Deseja cadastrar este e-mail para prosseguir com a análise?
        </Text>

        <Group justify="flex-end" gap="sm">
          <Button variant="subtle" onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button onClick={onConfirm} loading={loading}>
            Cadastrar e Continuar
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
