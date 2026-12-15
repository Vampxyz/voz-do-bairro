import {
  Home,
  MessageSquareText,
  Plus,
  Route,
  ShieldCheck,
} from "lucide-react";

interface SidebarProps {
  paginaAtiva?: "ocorrencias" | "registrar" | "acompanhar";
}

const ITENS_MENU = [
  {
    id: "ocorrencias" as const,
    label: "Ocorrências",
    href: "/",
    icon: Home,
  },
  {
    id: "registrar" as const,
    label: "Registrar",
    href: "/nova-ocorrencia",
    icon: Plus,
  },
  {
    id: "acompanhar" as const,
    label: "Acompanhar",
    href: "/ocorrencia/1",
    icon: Route,
  },
];

export function Sidebar({ paginaAtiva = "registrar" }: SidebarProps) {
  return (
    <>
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200 min-h-screen justify-between p-5">
        <div className="space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-3 px-1">
            <div className="w-10 h-10 rounded-xl bg-[#1E40AF] text-white flex items-center justify-center shadow-sm shrink-0">
              <MessageSquareText className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-base leading-tight text-[#0F172A]">
                Voz do Bairro
              </p>
              <p className="text-xs text-slate-500">Sua voz transforma</p>
            </div>
          </div>

          {/* Navegação */}
          <nav className="space-y-1.5" aria-label="Menu principal">
            {ITENS_MENU.map((item) => {
              const Icone = item.icon;
              const ativo = paginaAtiva === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative flex items-center gap-3 h-12 px-4 rounded-xl text-sm font-semibold transition-colors ${
                    ativo
                      ? "bg-[#EFF6FF] text-[#1E40AF]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#0F172A]"
                  }`}
                >
                  {ativo && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#1E40AF]" />
                  )}
                  <Icone className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Rodapé da Sidebar */}
        <div className="space-y-4 pt-6">
          <div className="rounded-xl bg-[#EFF6FF] border border-blue-100 p-4 text-[#1E40AF]">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-xs leading-tight">
                  Participação segura
                </p>
                <p className="text-[11px] text-[#1E40AF]/80 mt-1.5 leading-relaxed">
                  Seus dados são protegidos e usados apenas para acompanhar suas
                  solicitações.
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-center text-slate-400 font-medium">
            Prefeitura + Cidadão
          </p>
        </div>
      </aside>

      {/* Barra Inferior Mobile */}
      <nav
        aria-label="Menu mobile"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 px-2 py-1.5"
      >
        <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
          {ITENS_MENU.map((item) => {
            const Icone = item.icon;
            const ativo = paginaAtiva === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                className={`flex flex-col items-center justify-center min-h-[48px] rounded-lg text-xs font-semibold gap-1 transition-colors ${
                  ativo
                    ? "text-[#1E40AF] bg-[#EFF6FF]"
                    : "text-slate-500 hover:text-[#0F172A]"
                }`}
              >
                <Icone className="w-5 h-5" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}