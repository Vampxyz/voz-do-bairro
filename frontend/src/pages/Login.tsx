import { useState, FormEvent } from "react";
import { toast } from "sonner";
import { ChevronRight, MessageSquareText, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AuthBanner } from "@/components/AuthBanner";

export function Login() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro("");

    const cpfLimpo = cpf.replace(/\D/g, "");

    if (!cpfLimpo || !senha.trim()) {
      setErro("Preencha o CPF e a senha para continuar.");
      return;
    }

    if (cpfLimpo.length !== 11) {
      setErro("Informe um CPF válido com 11 dígitos.");
      return;
    }

    if (senha.length < 8) {
      setErro("A senha deve ter no mínimo 8 caracteres.");
      return;
    }

    console.log("Login enviado:", { cpf: cpfLimpo, senha });
    toast.success("Login realizado com sucesso!");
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
              Bem-vindo de volta
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
              Entre na sua conta
            </h1>
            <p className="text-sm text-slate-500">
              Acompanhe suas ocorrências e as melhorias do seu bairro.
            </p>
          </div>

          {/* Abas Entrar / Criar conta */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg">
            <span className="text-center py-2.5 text-sm font-semibold rounded-md bg-white text-[#1E40AF] shadow-sm">
              Entrar
            </span>
            <a
              href="/cadastro"
              className="text-center py-2.5 text-sm font-medium rounded-md text-slate-600 hover:text-[#0F172A] transition-colors"
            >
              Criar conta
            </a>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-4">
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

            {erro && (
              <p className="text-sm font-medium text-[#EF4444]" role="alert">
                {erro}
              </p>
            )}

            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold bg-[#1E40AF] hover:bg-[#1E3A8A] text-white gap-2"
            >
              Entrar na conta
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

export default Login;