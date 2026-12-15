import { useState, FormEvent, ChangeEvent, useRef } from "react";
import { toast } from "sonner";
import { Camera, Check, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";

const CATEGORIAS = [
  "Iluminação pública",
  "Buraco na via / Asfalto",
  "Coleta de lixo / Entulho",
  "Vazamento de água / Esgoto",
  "Poda de árvore / Calçada",
  "Sinalização / Trânsito",
  "Outros",
];

const TAMANHO_MAXIMO_BYTES = 10 * 1024 * 1024; // 10 MB

export function NovaOcorrencia() {
  const [fotoArquivo, setFotoArquivo] = useState<File | null>(null);
  const [fotoPreview, setFotoPreview] = useState<string | null>(null);
  const [categoria, setCategoria] = useState("");
  const [bairro, setBairro] = useState("");
  const [pontoReferencia, setPontoReferencia] = useState("");
  const [descricao, setDescricao] = useState("");
  const [erro, setErro] = useState("");

  const inputFotoRef = useRef<HTMLInputElement>(null);

  function handleSelecionarFoto(e: ChangeEvent<HTMLInputElement>) {
    setErro("");
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;

    const tiposPermitidos = ["image/jpeg", "image/png"];
    if (!tiposPermitidos.includes(arquivo.type)) {
      setErro("Envie uma imagem no formato JPG ou PNG.");
      return;
    }

    if (arquivo.size > TAMANHO_MAXIMO_BYTES) {
      setErro("A foto deve ter no máximo 10 MB.");
      return;
    }

    setFotoArquivo(arquivo);
    setFotoPreview(URL.createObjectURL(arquivo));
  }

  function handleRemoverFoto() {
    setFotoArquivo(null);
    setFotoPreview(null);
    if (inputFotoRef.current) {
      inputFotoRef.current.value = "";
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro("");

    if (!fotoArquivo) {
      setErro("Adicione uma foto do problema para continuar.");
      return;
    }

    if (!categoria) {
      setErro("Selecione a categoria do problema.");
      return;
    }

    if (!bairro.trim()) {
      setErro("Informe o bairro onde ocorreu o problema.");
      return;
    }

    if (!descricao.trim()) {
      setErro("Descreva o problema para ajudar no atendimento.");
      return;
    }

    console.log("Nova ocorrência enviada:", {
      foto: fotoArquivo.name,
      categoria,
      bairro: bairro.trim(),
      ponto_referencia: pontoReferencia.trim(),
      descricao: descricao.trim(),
    });

    toast.success("Ocorrência registrada com sucesso!");

    // Limpa o formulário após o envio
    handleRemoverFoto();
    setCategoria("");
    setBairro("");
    setPontoReferencia("");
    setDescricao("");
  }

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#0F172A] font-sans">
      <Sidebar paginaAtiva="registrar" />

      <main className="flex-1 px-4 py-6 pb-24 sm:px-8 sm:py-8 lg:pb-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Cabeçalho */}
          <header className="space-y-1">
            <p className="text-xs font-bold tracking-wider uppercase text-[#1E40AF]">
              Nova ocorrência
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Registrar problema
            </h1>
            <p className="text-sm sm:text-base text-slate-500">
              Tire uma foto, conte o que aconteceu e nós encaminhamos para quem
              pode resolver.
            </p>
          </header>

          {/* Formulário em 2 colunas no desktop */}
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Coluna Esquerda - Upload da Foto + Dica */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#0F172A]">
                  Foto do problema <span className="text-[#EF4444]">*</span>
                </label>

                <input
                  ref={inputFotoRef}
                  type="file"
                  accept="image/jpeg,image/png"
                  capture="environment"
                  onChange={handleSelecionarFoto}
                  className="hidden"
                />

                {fotoPreview ? (
                  <div className="relative rounded-2xl overflow-hidden border-2 border-[#1E40AF]/30 bg-white">
                    <img
                      src={fotoPreview}
                      alt="Pré-visualização do problema"
                      className="w-full h-72 object-cover"
                    />
                    <button
                      type="button"
                      onClick={handleRemoverFoto}
                      aria-label="Remover foto"
                      className="absolute top-3 right-3 h-10 w-10 rounded-full bg-slate-900/75 text-white flex items-center justify-center hover:bg-slate-900 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => inputFotoRef.current?.click()}
                    className="w-full min-h-[290px] rounded-2xl border-2 border-dashed border-blue-300 bg-[#EFF6FF]/60 hover:bg-[#EFF6FF] transition-colors flex flex-col items-center justify-center text-center p-6 gap-3 cursor-pointer"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#1E40AF] text-white flex items-center justify-center shadow-sm">
                      <Camera className="w-6 h-6" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-base font-bold text-[#0F172A]">
                        Tirar ou adicionar foto
                      </p>
                      <p className="text-sm text-slate-500 max-w-[230px]">
                        Mostre o problema e um pouco do local ao redor.
                      </p>
                    </div>

                    <span className="mt-1 inline-block rounded-lg bg-white border border-blue-100 px-3 py-1.5 text-xs font-semibold text-[#1E40AF] shadow-xs">
                      JPG ou PNG · até 10 MB
                    </span>
                  </button>
                )}
              </div>

              {/* Caixa de Dica */}
              <div className="rounded-xl bg-amber-50 border border-amber-100 px-4 py-3.5 text-xs sm:text-sm text-amber-900 leading-relaxed">
                <span className="font-bold">Dica:</span> não fotografe rostos,
                placas de veículos ou documentos.
              </div>
            </div>

            {/* Coluna Direita - Campos do Formulário */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-5">
              {/* Categoria */}
              <div className="space-y-1.5">
                <label
                  htmlFor="categoria"
                  className="text-sm font-semibold text-[#0F172A]"
                >
                  Categoria do problema{" "}
                  <span className="text-[#EF4444]">*</span>
                </label>
                <select
                  id="categoria"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="w-full h-12 rounded-md border border-input bg-background px-3 text-base text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                >
                  <option value="">Selecione uma categoria</option>
                  {CATEGORIAS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bairro */}
              <div className="space-y-1.5">
                <label
                  htmlFor="bairro"
                  className="text-sm font-semibold text-[#0F172A]"
                >
                  Bairro <span className="text-[#EF4444]">*</span>
                </label>
                <Input
                  id="bairro"
                  type="text"
                  placeholder="Ex.: Vila Mariana"
                  className="h-12 text-base"
                  value={bairro}
                  onChange={(e) => setBairro(e.target.value)}
                />
              </div>

              {/* Ponto de referência */}
              <div className="space-y-1.5">
                <label
                  htmlFor="referencia"
                  className="text-sm font-semibold text-[#0F172A]"
                >
                  Ponto de referência
                </label>
                <Input
                  id="referencia"
                  type="text"
                  placeholder="Ex.: próximo ao posto de saúde"
                  className="h-12 text-base"
                  value={pontoReferencia}
                  onChange={(e) => setPontoReferencia(e.target.value)}
                />
              </div>

              {/* Descrição */}
              <div className="space-y-1.5">
                <label
                  htmlFor="descricao"
                  className="text-sm font-semibold text-[#0F172A]"
                >
                  Descreva o problema <span className="text-[#EF4444]">*</span>
                </label>
                <textarea
                  id="descricao"
                  rows={4}
                  maxLength={500}
                  placeholder="Conte o que está acontecendo e há quanto tempo..."
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-base text-[#0F172A] placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#1E40AF] resize-none"
                />
                <p className="text-xs text-slate-400 text-right">
                  {descricao.length}/500 caracteres
                </p>
              </div>

              {erro && (
                <p className="text-sm font-medium text-[#EF4444]" role="alert">
                  {erro}
                </p>
              )}

              <div className="pt-2 border-t border-slate-100 space-y-2.5">
                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold bg-[#1E40AF] hover:bg-[#1E3A8A] text-white gap-2"
                >
                  <Check className="w-4 h-4" />
                  Enviar ocorrência
                </Button>
                <p className="text-xs text-center text-slate-500">
                  Ao enviar, você poderá acompanhar todas as etapas.
                </p>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default NovaOcorrencia;