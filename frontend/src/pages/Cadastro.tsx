import { useState, FormEvent } from "react";
import { toast } from "sonner";
import { ChevronRight, MessageSquareText, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AuthBanner } from "@/components/AuthBanner";

function ehMaiorDeIdade(dataNascimento: string): boolean {
  const hoje = new Date();
  const nascimento = new Date(dataNascimento + "T00:00:00");
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const mes = hoje.getMonth() - nascimento.getMonth();

  if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
    idade--;
  }
  return idade >= 18;
}

export function Cadastro() {
  const [nomeCompleto, setNomeCompleto] = useState("");
  const [cpf, setCpf] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [celular, setCelular] = useState("");
  const [senha, setSenha] = useState("");
  const [aceitouTermos, setAceitouTermos] = useState(false);
  const [erro, setErro] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro("");

    const cpfLimpo = cpf.replace(/\D/g, "");

    if (
      !nomeCompleto.trim() ||
      !cpfLimpo ||
      !dataNascimento ||
      !celular.trim() ||
      !senha.trim()
    ) {
      setErro("Preencha todos os campos obrigatórios.");
      return;
    }

    if (cpfLimpo.length !== 11) {
      setErro("O CPF deve conter exatamente 11 dígitos.");
      return;
    }

    if (!ehMaiorDeIdade(dataNascimento)) {
      setErro("É necessário ter 18 anos ou mais para criar uma conta.");
      return;
    }

    if (senha.length < 8) {
      setErro("A senha deve ter no mínimo 8 caracteres.");
      return;
    }

    if (!aceitouTermos) {
      setErro("Você precisa aceitar os Termos de Uso e a Política de Privacidade.");
      return;
    }

    console.log("Cadastro enviado:", {
      nome_completo: nomeCompleto,
      cpf: cpfLimpo,
      data_nascimento: dataNascimento,
      telefone: celular,
      aceitou_termos: aceitouTermos,
    });

    toast.success("Conta criada com sucesso!");
  }

  return (
    <div className="min-h-screen flex bg-white text-[#0F172A] font-sans">
      {/* Coluna Esquerda - Formulário */}
      <div className="w-full lg:w-5/12 flex flex-col justify-center px-6 py-10 sm:px-12 xl:px-16">
        <div className="w-full max-w-md mx-auto space-y-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1E40AF] text-white flex items-center justify-center shadow-sm">
              <MessageSquareText className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-base leading-tight text-[#0F172A]">
                Voz do Bairro
              </p>
              <p className="text-xs text-slate-500">Sua voz transforma</p>
            </div>
          </div>

          {/* Cabeçalho */}
          <div className="space-y-1.5">
            <p className="text-xs font-bold tracking-wider uppercase text-[#1E40AF]">
              Primeiro acesso
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
              Crie sua conta
            </h1>
            <p className="text-sm text-slate-500">
              Leva menos de 2 minutos. Seus dados ficam protegidos.
            </p>
          </div>

          {/* Abas Entrar / Criar conta */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg">
            <a
              href="/login"
              className="text-center py-2.5 text-sm font-medium rounded-md text-slate-600 hover:text-[#0F172A] transition-colors"
            >
              Entrar
            </a>
            <span className="text-center py-2.5 text-sm font-semibold rounded-md bg-white text-[#1E40AF] shadow-sm">
              Criar conta
            </span>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="nome" className="text-sm font-semibold">
                Nome completo
              </label>
              <Input
                id="nome"
                type="text"
                placeholder="Como aparece no seu documento"
                className="h-12 text-base"
                value={nomeCompleto}
                onChange={(e) => setNomeCompleto(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="cpf" className="text-sm font-semibold">
                  CPF
                </label>
                <Input
                  id="cpf"
                  type="text"
                  placeholder="000.000.000-00"
                  className="h-12 text-base"
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="nascimento" className="text-sm font-semibold">
                  Data de nascimento
                </label>
                <Input
                  id="nascimento"
                  type="date"
                  className="h-12 text-base"
                  value={dataNascimento}
                  onChange={(e) => setDataNascimento(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="celular" className="text-sm font-semibold">
                Celular
              </label>
              <Input
                id="celular"
                type="tel"
                placeholder="(00) 00000-0000"
                className="h-12 text-base"
                value={celular}
                onChange={(e) => setCelular(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="senha" className="text-sm font-semibold">
                Senha
              </label>
              <Input
                id="senha"
                type="password"
                placeholder="Mínimo de 8 caracteres"
                className="h-12 text-base"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
            </div>

            <label className="flex items-start gap-2.5 text-sm text-slate-600 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={aceitouTermos}
                onChange={(e) => setAceitouTermos(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#1E40AF]"
              />
              <span>
                Aceito os{" "}
                <a
                  href="/termos"
                  className="font-semibold text-[#1E40AF] underline"
                >
                  Termos de Uso
                </a>{" "}
                e a Política de Privacidade.
              </span>
            </label>

            {erro && (
              <p className="text-sm font-medium text-[#EF4444]" role="alert">
                {erro}
              </p>
            )}

            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold bg-[#1E40AF] hover:bg-[#1E3A8A] text-white gap-2"
            >
              Criar minha conta
              <ChevronRight className="w-4 h-4" />
            </Button>
          </form>

          {/* Rodapé LGPD */}
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 pt-2">
            <ShieldCheck className="w-4 h-4 text-slate-400" />
            <span>Ambiente seguro e protegido pela LGPD</span>
          </div>
        </div>
      </div>

      {/* Coluna Direita - Banner Azul */}
      <AuthBanner />
    </div>
  );
}

export default Cadastro;