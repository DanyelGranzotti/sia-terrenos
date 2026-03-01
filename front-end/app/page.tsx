"use client";

import { IconBuilding, IconWaveSawTool } from "@tabler/icons-react";
import { useState } from "react";
import { FeatureCards } from "./components/FeatureCards";
import { FeedbackCard } from "./components/FeedbackCard";
import { LandForm } from "./components/LandForm";
import { RegistrationModal } from "./components/RegistrationModal";
import { useRegisterBroker } from "./hooks/useRegisterBroker";
import { useSubmitLandForm } from "./hooks/useSubmitLandForm";
import { ApiResponse, FormData } from "./types";

export default function Home() {
  const [apiResponse, setApiResponse] = useState<ApiResponse | null>(null);
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<FormData | null>(null);
  const [resubmitStep, setResubmitStep] = useState(0);

  const { mutate: submitForm, isPending: isSubmitting } = useSubmitLandForm();
  const { mutate: registerBroker, isPending: isRegistering } =
    useRegisterBroker();

  const handleFormSuccess = (response: ApiResponse, formData: FormData) => {
    if (response.requerCadastro) {
      setPendingFormData(formData);
      setShowRegistrationModal(true);
    } else {
      setApiResponse(response);
    }
  };

  const handleConfirmRegistration = () => {
    if (!pendingFormData) return;

    registerBroker(
      {
        nome: pendingFormData.nome,
        email: pendingFormData.email,
      },
      {
        onSuccess: () => {
          setShowRegistrationModal(false);
          setResubmitStep(1);

          setTimeout(() => setResubmitStep(2), 800);

          submitForm(pendingFormData, {
            onSuccess: (data) => {
              setResubmitStep(3);
              setTimeout(() => {
                setApiResponse(data);
                setPendingFormData(null);
                setTimeout(() => setResubmitStep(0), 2000);
              }, 800);
            },
            onError: () => {
              setResubmitStep(0);
            },
          });
        },
      },
    );
  };

  const handleCancelRegistration = () => {
    setShowRegistrationModal(false);
    setPendingFormData(null);
    setResubmitStep(0);
  };

  const handleNewSubmission = () => {
    setApiResponse(null);
    setPendingFormData(null);
    setResubmitStep(0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="w-full py-6 px-4 bg-blue-900 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <IconBuilding size={32} className="text-white" />
            <div>
              <h1 className="text-white font-bold text-2xl tracking-tight">
                Seazone
              </h1>
              <p className="text-cyan-100 text-xs">Portal Sia de Expansão</p>
            </div>
          </div>
          <IconWaveSawTool size={24} className="text-cyan-200" />
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="bg-blue-900 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-md">
              Análise Inteligente com IA
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 leading-tight">
            Portal Sia de Expansão
            <br />
            <span className="text-blue-900">de Terrenos</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Compartilhe oportunidades de terrenos para temporada e receba uma
            análise instantânea da nossa IA. A Sia avalia prioridade,
            localização e viabilidade do investimento.
          </p>
        </div>

        <div className="transition-all duration-500">
          {!apiResponse ? (
            <div className="animate-fade-in">
              <LandForm
                onSuccess={handleFormSuccess}
                externalPending={isSubmitting}
                externalStep={resubmitStep}
              />
            </div>
          ) : (
            <div className="animate-fade-in">
              <FeedbackCard
                response={apiResponse}
                onNewSubmission={handleNewSubmission}
              />
            </div>
          )}
        </div>

        {!apiResponse && <FeatureCards />}

        <RegistrationModal
          opened={showRegistrationModal}
          onClose={handleCancelRegistration}
          onConfirm={handleConfirmRegistration}
          email={pendingFormData?.email || ""}
          loading={isRegistering}
        />
      </main>

      <footer className="w-full py-8 px-4 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400 text-xs mt-2">
            Análise automatizada com n8n + Gemini
          </p>
        </div>
      </footer>
    </div>
  );
}
