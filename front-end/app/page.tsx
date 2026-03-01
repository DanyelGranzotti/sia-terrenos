"use client";

import { IconBuilding, IconWaveSawTool } from "@tabler/icons-react";
import { useState } from "react";
import { FeatureCards } from "./components/FeatureCards";
import { FeedbackCard } from "./components/FeedbackCard";
import { LandForm } from "./components/LandForm";
import { ApiResponse } from "./types";

export default function Home() {
  const [apiResponse, setApiResponse] = useState<ApiResponse | null>(null);

  const handleFormSuccess = (response: ApiResponse) => {
    setApiResponse(response);
  };

  const handleNewSubmission = () => {
    setApiResponse(null);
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
              <LandForm onSuccess={handleFormSuccess} />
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
