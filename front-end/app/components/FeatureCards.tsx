import { IconBeach, IconBolt, IconTarget } from "@tabler/icons-react";

const FEATURES = [
  {
    icon: IconBolt,
    title: "Análise Instantânea",
    description:
      "A Sia processa sua proposta em segundos usando inteligência artificial avançada.",
  },
  {
    icon: IconTarget,
    title: "Priorização Inteligente",
    description:
      "Terrenos com alto potencial recebem prioridade alta automaticamente.",
  },
  {
    icon: IconBeach,
    title: "Foco em Temporada",
    description:
      "Especialização em imóveis para aluguel por temporada em regiões litorâneas.",
  },
];

export function FeatureCards() {
  return (
    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
      {FEATURES.map((feature) => {
        const Icon = feature.icon;
        return (
          <div
            key={feature.title}
            className="bg-white p-6 rounded-xl shadow-md border border-slate-200"
          >
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <Icon size={32} className="text-white" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">
              {feature.title}
            </h3>
            <p className="text-slate-600 text-sm">{feature.description}</p>
          </div>
        );
      })}
    </div>
  );
}
