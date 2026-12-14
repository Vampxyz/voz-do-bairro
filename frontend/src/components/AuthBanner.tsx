import { ShieldCheck } from "lucide-react";

export function AuthBanner() {
  return (
    <div className="hidden lg:flex lg:w-7/12 relative overflow-hidden bg-[#1E3A8A] text-white flex-col justify-between p-12 xl:p-16">
      {/* Círculo decorativo de fundo */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#254EDB]/40 pointer-events-none" />

      {/* Cards de métricas no topo */}
      <div className="relative z-10 flex flex-wrap gap-4 pt-4">
        <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-6 py-5 min-w-[180px]">
          <p className="text-3xl font-bold tracking-tight">2.847</p>
          <p className="text-xs text-blue-100 mt-1">ocorrências resolvidas</p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-6 py-5 min-w-[180px] mt-4">
          <p className="text-3xl font-bold tracking-tight">89%</p>
          <p className="text-xs text-blue-100 mt-1">de satisfação cidadã</p>
        </div>
      </div>

      {/* Bloco inferior: Card de segurança + Chamada principal */}
      <div className="relative z-10 space-y-8 max-w-lg">
        <div className="bg-white text-[#1E40AF] rounded-xl p-5 shadow-lg max-w-[260px]">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-[#1E40AF]" />
            <div>
              <p className="font-bold text-sm leading-tight">
                Participação segura
              </p>
              <p className="text-xs text-[#1E40AF]/80 mt-1.5 leading-relaxed">
                Seus dados são protegidos e usados apenas para acompanhar suas
                solicitações.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-4xl font-bold leading-tight tracking-tight">
            Uma cidade melhor começa com a sua voz.
          </h2>
          <p className="text-base text-blue-100/90 leading-relaxed">
            Reporte problemas, acompanhe cada etapa e veja a transformação
            acontecer.
          </p>
        </div>
      </div>
    </div>
  );
}