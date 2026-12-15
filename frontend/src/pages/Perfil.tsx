import { useState, FormEvent } from "react";
import { toast } from "sonner";
import { Check, Home, LogOut, Pencil, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface OcorrenciaResumo {
  id: string;
  codigo: string;
  titulo: string;
  local: string;
  status: "Pendente" | "Em andamento" | "Resolvido";
}

const OCORRENCIAS_ABERTAS: OcorrenciaResumo[] = [
  {
    id: "1",
    codigo: "VB-2026-0418",
    titulo: "Buraco na via",
    local: "Boa Viagem, Recife",
    status: "Pendente",
  },
  {
    id: "2",
    codigo: "VB-2026-0409",
    titulo: "Poste apagado",
    local: "Candeias, Jaboatão",
    status: "Em andamento",
  },
  {
    id: "3",
    codigo: "VB-2026-0396",
    titulo: "Descarte irregular",
    local: "Piedade, Jaboatão",
    status: "Pendente",
  },
];

export function Perfil() {
  const [editando, setEditando] = useState(false);
  const [telefone, setTelefone] = useState("(81) 90000-0000");
  const [novaSenha, setNovaSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleSalvarDados(e: FormEvent) {
    e.preventDefault();
    setErro("");

    if (!telefone.trim()) {
      setErro("Informe um número de telefone válido.");
      return;
    }

    if (novaSenha && novaSenha.length < 8) {
      setErro("A nova senha deve ter no mínimo 8 caracteres.");
      return;
    }

    toast.success("Dados atualizados com sucesso!");
    setNovaSenha("");
    setEditando(false);
  }

  function handleSair() {
    toast.info("Você saiu da sua conta.");
    window.location.href = "/login";
  }

  function corStatus(status: OcorrenciaResumo["status"]) {
    if (status === "Resolvido") return "bg-[#10B981] text-white";
    if (status === "Em andamento") return "bg-[#F59E0B] text-[#0F172A]";
    return "bg-[#EF4444] text-white";
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans pb-10">
      {/* Cabeçalho Mobile / Topo */}
      <header className="bg-white border-b border-slate-200 px-4 py-3.5">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1E40AF] text-white flex items-center justify-center shadow-xs shrink-0">
            <Home className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-base leading-tight text-[#0F172A]">
              Voz do Bairro
            </p>
            <p className="text-xs text-slate-500">Sua voz transforma</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 sm:px-6 space-y-5">
        {/* Título da Página */}
        <section className="space-y-1">
          <p className="text-xs font-bold tracking-wider uppercase text-[#1E40AF]">
            Conta cidadã
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            Meu Perfil
          </h1>
          <p className="text-sm text-slate-500">Seus dados e solicitações.</p>
        </section>

        {/* Aviso demonstrativo */}
        <div className="rounded-xl bg-white border border-slate-200/80 px-4 py-2.5 text-xs text-slate-500">
          Perfil demonstrativo • dados fictícios
        </div>

        {/* Grid responsivo: 1 coluna no celular, 2 colunas no desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Card de Dados da Conta */}
          <section className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-5">
            {/* Selo Verificado */}
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3 py-1.5 text-xs font-bold text-[#0F172A]">
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              Perfil verificado
            </span>

            {!editando ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-slate-500">Nome</p>
                  <p className="text-sm font-bold text-[#0F172A] mt-0.5">
                    Ana Beatriz Santos
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">CPF</p>
                  <p className="text-sm font-bold text-[#0F172A] mt-0.5">
                    ***.482.***-**
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">E-mail</p>
                  <p className="text-sm font-bold text-[#0F172A] mt-0.5">
                    ana.beatriz@exemplo.com
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Telefone</p>
                  <p className="text-sm font-bold text-[#0F172A] mt-0.5">
                    {telefone}
                  </p>
                </div>

                <div className="pt-2 space-y-2.5">
                  <Button
                    type="button"
                    onClick={() => setEditando(true)}
                    className="w-full h-12 text-base font-semibold bg-[#1E40AF] hover:bg-[#1E3A8A] text-white gap-2"
                  >
                    <Pencil className="w-4 h-4" />
                    Editar dados
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleSair}
                    className="w-full h-12 text-base font-semibold border-slate-200 text-[#0F172A] hover:bg-slate-50 gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Sair da conta
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSalvarDados} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="telefone"
                    className="text-sm font-semibold text-[#0F172A]"
                  >
                    Telefone
                  </label>
                  <Input
                    id="telefone"
                    type="tel"
                    className="h-12 text-base"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="nova-senha"
                    className="text-sm font-semibold text-[#0F172A]"
                  >
                    Nova senha (opcional)
                  </label>
                  <Input
                    id="nova-senha"
                    type="password"
                    placeholder="Mínimo de 8 caracteres"
                    className="h-12 text-base"
                    value={novaSenha}
                    onChange={(e) => setNovaSenha(e.target.value)}
                  />
                </div>

                {erro && (
                  <p className="text-sm font-medium text-[#EF4444]" role="alert">
                    {erro}
                  </p>
                )}

                <div className="pt-2 space-y-2.5">
                  <Button
                    type="submit"
                    className="w-full h-12 text-base font-semibold bg-[#1E40AF] hover:bg-[#1E3A8A] text-white gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Salvar alterações
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setEditando(false);
                      setNovaSenha("");
                      setErro("");
                    }}
                    className="w-full h-12 text-base font-semibold border-slate-200 text-[#0F172A] gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancelar
                  </Button>
                </div>
              </form>
            )}
          </section>

          {/* Card de Ocorrências Abertas */}
          <section className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Ocorrências abertas
            </h2>

            <div className="space-y-3">
              {OCORRENCIAS_ABERTAS.map((item) => (
                <a
                  key={item.id}
                  href={`/ocorrencia/${item.id}`}
                  className="block rounded-xl border border-slate-200/80 p-4 hover:border-[#1E40AF]/40 hover:bg-slate-50/60 transition-colors space-y-2"
                >
                  <p className="text-sm font-bold text-[#0F172A]">
                    {item.titulo}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.codigo} • {item.local}
                  </p>
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 text-xs font-bold ${corStatus(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Perfil;