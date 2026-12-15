import { useState } from "react";
import { toast } from "sonner";
import {
  Building2,
  Check,
  Clock,
  Construction,
  MapPin,
  Star,
  Upload,
} from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";

type PerfilUsuario =
  | "MORADOR"
  | "ASSOCIACAO"
  | "ORGAO_PUBLICO"
  | "EMPRESA_PRIVADA";

type StatusEtapa = "concluida" | "atual" | "pendente";

interface Etapa {
  titulo: string;
  data: string;
  descricao: string;
  status: StatusEtapa;
}

const OCORRENCIA_MOCK = {
  codigo: "#VB-2048",
  status: "Em Andamento" as "Pendente" | "Em Andamento" | "Resolvido",
  titulo: "Buraco grande na via",
  descricao:
    "Buraco aumentando há cerca de duas semanas, próximo à faixa de pedestres. Oferece risco para motos e bicicletas.",
  categoria: "Vias públicas",
  bairro: "Vila Mariana",
  fotoUrl:
    "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=900&q=80",
  orgaoResponsavel: "Secretaria de Zeladoria Urbana",
  equipeParceira: "Equipe parceira: Pavimenta SP · Ordem de serviço 49382",
  previsaoConclusao: "até 15 de junho, às 18h.",
  etapas: [
    {
      titulo: "Registrado",
      data: "12 jun · 08:42",
      descricao: "Sua ocorrência foi recebida pelo Voz do Bairro.",
      status: "concluida",
    },
    {
      titulo: "Encaminhado",
      data: "12 jun · 10:15",
      descricao: "Enviada para a Secretaria de Zeladoria Urbana.",
      status: "concluida",
    },
    {
      titulo: "Em execução",
      data: "14 jun · 09:30",
      descricao: "Equipe técnica no local. Reparo iniciado.",
      status: "atual",
    },
    {
      titulo: "Resolvido",
      data: "Previsão: 15 jun",
      descricao: "O reparo será verificado antes da conclusão.",
      status: "pendente",
    },
  ] as Etapa[],
};

export function AcompanharSolucao() {
  // Perfil temporário até a integração do login/JWT pelo Back-end
  const [perfilUsuario] = useState<PerfilUsuario>("MORADOR");
  const [avaliacao, setAvaliacao] = useState<number>(0);

  const etapasConcluidasOuAtual = OCORRENCIA_MOCK.etapas.filter(
    (e) => e.status === "concluida" || e.status === "atual"
  ).length;

  function handleAvaliar(nota: number) {
    setAvaliacao(nota);
    toast.success(`Avaliação de ${nota} estrela(s) enviada com sucesso!`);
  }

  function handleAtualizarComprovar() {
    toast.success("Status da ocorrência atualizado!");
  }

  const corBadgeStatus =
    OCORRENCIA_MOCK.status === "Resolvido"
      ? "bg-emerald-50 text-[#10B981] border-emerald-200"
      : OCORRENCIA_MOCK.status === "Pendente"
      ? "bg-red-50 text-[#EF4444] border-red-200"
      : "bg-amber-50 text-[#D97706] border-amber-200";

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#0F172A] font-sans">
      <Sidebar paginaAtiva="acompanhar" />

      <main className="flex-1 px-4 py-6 pb-24 sm:px-8 sm:py-8 lg:pb-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Cabeçalho */}
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold tracking-wider uppercase text-[#1E40AF]">
                Ocorrência {OCORRENCIA_MOCK.codigo}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                Acompanhar solução
              </h1>
              <p className="text-sm sm:text-base text-slate-500">
                Veja quem está cuidando e cada avanço até a conclusão.
              </p>
            </div>

            <span
              className={`self-start sm:self-auto inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold border ${corBadgeStatus}`}
            >
              {OCORRENCIA_MOCK.status}
            </span>
          </header>

          {/* Conteúdo em 2 colunas no desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Coluna Esquerda - Foto, Detalhes e Órgão Responsável */}
            <div className="lg:col-span-7 space-y-5">
              {/* Card Principal da Ocorrência */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="relative">
                  <img
                    src={OCORRENCIA_MOCK.fotoUrl}
                    alt={OCORRENCIA_MOCK.titulo}
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                  <span className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-xs font-medium px-3 py-1.5 rounded-lg">
                    Foto enviada pelo cidadão
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  {/* Tags de Categoria e Bairro */}
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                      <Construction className="w-3.5 h-3.5 text-slate-500" />
                      {OCORRENCIA_MOCK.categoria}
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {OCORRENCIA_MOCK.bairro}
                    </span>
                  </div>

                  {/* Título e Descrição */}
                  <div className="space-y-1.5">
                    <h2 className="text-xl font-bold text-[#0F172A]">
                      {OCORRENCIA_MOCK.titulo}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {OCORRENCIA_MOCK.descricao}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Órgão Responsável */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#1E40AF] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-bold tracking-wider uppercase text-slate-400">
                    Órgão responsável
                  </p>
                  <p className="text-base font-bold text-[#0F172A]">
                    {OCORRENCIA_MOCK.orgaoResponsavel}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {OCORRENCIA_MOCK.equipeParceira}
                  </p>
                </div>
              </div>
            </div>

            {/* Coluna Direita - Linha do Tempo */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-6">
              {/* Topo do Card de Progresso */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#1E40AF]">
                    Progresso
                  </p>
                  <h2 className="text-lg font-bold text-[#0F172A] mt-0.5">
                    Etapas da solução
                  </h2>
                </div>
                <span className="text-sm font-bold text-[#D97706]">
                  {etapasConcluidasOuAtual} de {OCORRENCIA_MOCK.etapas.length}
                </span>
              </div>

              {/* Linha do Tempo Vertical */}
              <ol className="relative space-y-6">
                {OCORRENCIA_MOCK.etapas.map((etapa, index) => {
                  const ehUltima = index === OCORRENCIA_MOCK.etapas.length - 1;

                  return (
                    <li key={etapa.titulo} className="relative flex gap-4">
                      {/* Linha vertical conectora */}
                      {!ehUltima && (
                        <span
                          className={`absolute left-[15px] top-8 bottom-[-24px] w-0.5 ${
                            etapa.status === "concluida"
                              ? "bg-[#1E40AF]"
                              : etapa.status === "atual"
                              ? "bg-blue-200"
                              : "bg-slate-200"
                          }`}
                        />
                      )}

                      {/* Ícone da Etapa */}
                      <div className="relative z-10 shrink-0 mt-0.5">
                        {etapa.status === "concluida" && (
                          <div className="w-8 h-8 rounded-full bg-[#1E40AF] text-white flex items-center justify-center shadow-xs">
                            <Check className="w-4 h-4 stroke-[2.5]" />
                          </div>
                        )}

                        {etapa.status === "atual" && (
                          <div className="w-8 h-8 rounded-full bg-amber-50 border-2 border-[#F59E0B] flex items-center justify-center">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#D97706]" />
                          </div>
                        )}

                        {etapa.status === "pendente" && (
                          <div className="w-8 h-8 rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center">
                            <span className="w-2 h-2 rounded-full bg-slate-400" />
                          </div>
                        )}
                      </div>

                      {/* Textos da Etapa */}
                      <div className="space-y-1 pb-1">
                        <div className="flex items-center gap-2">
                          <p
                            className={`text-sm font-bold ${
                              etapa.status === "pendente"
                                ? "text-slate-500"
                                : "text-[#0F172A]"
                            }`}
                          >
                            {etapa.titulo}
                          </p>
                          {etapa.status === "atual" && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-[#B45309] text-[10px] font-bold uppercase tracking-wide">
                              Agora
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">{etapa.data}</p>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {etapa.descricao}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* Caixa de Previsão de Conclusão */}
              <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4 flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-emerald-900">
                  <p className="font-bold">Previsão de conclusão:</p>
                  <p className="text-emerald-800">
                    {OCORRENCIA_MOCK.previsaoConclusao}
                  </p>
                </div>
              </div>

              {/* Botões Adaptativos por Perfil (conforme Guia Técnico) */}
              {perfilUsuario === "MORADOR" &&
                OCORRENCIA_MOCK.status === "Resolvido" && (
                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Avalie o atendimento (1 a 5):
                    </p>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((nota) => (
                        <button
                          key={nota}
                          type="button"
                          onClick={() => handleAvaliar(nota)}
                          aria-label={`Avaliar com ${nota} estrelas`}
                          className="h-12 w-12 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-amber-50 transition-colors cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              nota <= avaliacao
                                ? "fill-[#F59E0B] text-[#F59E0B]"
                                : "text-slate-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              {(perfilUsuario === "ORGAO_PUBLICO" ||
                perfilUsuario === "EMPRESA_PRIVADA") && (
                <div className="pt-4 border-t border-slate-100">
                  <Button
                    type="button"
                    onClick={handleAtualizarComprovar}
                    className="w-full h-12 text-base font-semibold bg-[#1E40AF] hover:bg-[#1E3A8A] text-white gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Atualizar / Comprovar solução
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AcompanharSolucao;