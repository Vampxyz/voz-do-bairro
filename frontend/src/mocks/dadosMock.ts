import type { OcorrenciaMock, ParceiroMock } from "@/types"

export const ocorrenciasMock: OcorrenciaMock[] = [
  {
    id: 1,
    titulo: "Poste sem iluminação há 2 semanas",
    descricao:
      "O poste em frente à parada de ônibus da esquina queimou e a rua fica completamente escura à noite.",
    categoria: "Iluminação Pública",
    bairro: "Candeias",
    latitude: -8.2035,
    longitude: -34.9212,
    status: "EM_ANDAMENTO",
    fotoUrl:
      "https://placehold.co/600x400/1e293b/ffffff?text=Foto+Poste+Apagado",
    dataCriacao: "2026-12-05",
    autorNome: "Maria das Graças",
    responsavel: "Secretaria de Infraestrutura",
    historico: [
      {
        status: "PENDENTE",
        data: "05/12/2026",
        observacao: "Ocorrência registrada pelo morador.",
      },
      {
        status: "ENCAMINHADO",
        data: "07/12/2026",
        observacao: "Validado pela associação e enviado à Secretaria.",
      },
      {
        status: "EM_ANDAMENTO",
        data: "10/12/2026",
        observacao: "Equipe técnica agendada para troca da luminária.",
      },
    ],
  },
  {
    id: 2,
    titulo: "Buraco grande no cruzamento principal",
    descricao:
      "Buraco acumulando água da chuva e dificultando a passagem de idosos e ônibus.",
    categoria: "Infraestrutura de Ruas",
    bairro: "Piedade",
    latitude: -8.1802,
    longitude: -34.9185,
    status: "PENDENTE",
    fotoUrl: "https://placehold.co/600x400/334155/ffffff?text=Foto+Buraco+Rua",
    dataCriacao: "2026-12-10",
    autorNome: "João Carlos",
    historico: [
      {
        status: "PENDENTE",
        data: "10/12/2026",
        observacao: "Aguardando triagem inicial.",
      },
    ],
  },
  {
    id: 3,
    titulo: "Acúmulo de lixo na praça do bairro",
    descricao:
      "Lixeiras cheias e descarte irregular próximo ao parquinho infantil.",
    categoria: "Limpeza Urbana",
    bairro: "Boa Viagem",
    latitude: -8.1265,
    longitude: -34.9012,
    status: "RESOLVIDO",
    fotoUrl: "https://placehold.co/600x400/065f46/ffffff?text=Praca+Limpa",
    dataCriacao: "2026-11-28",
    autorNome: "Ana Paula",
    responsavel: "Cooperativa Recicla Bairro",
    historico: [
      {
        status: "PENDENTE",
        data: "28/11/2026",
        observacao: "Ocorrência registrada.",
      },
      {
        status: "ENCAMINHADO",
        data: "29/11/2026",
        observacao: "Encaminhado para mutirão de limpeza.",
      },
      {
        status: "RESOLVIDO",
        data: "03/12/2026",
        observacao:
          "Praça limpa e novas lixeiras instaladas com foto de comprovação.",
      },
    ],
  },
]

export const parceirosMock: ParceiroMock[] = [
  {
    id: 1,
    nome: "Secretaria Municipal de Infraestrutura",
    tipo: "ORGAO_PUBLICO",
    areaAtuacao: "Iluminação e Pavimentação",
    ocorrenciasAtendidas: 42,
  },
  {
    id: 2,
    nome: "Construtora Horizonte",
    tipo: "EMPRESA_PRIVADA",
    areaAtuacao: "Reforma de Praças e Calçadas",
    ocorrenciasAtendidas: 11,
  },
  {
    id: 3,
    nome: "Cooperativa Recicla Bairro",
    tipo: "EMPRESA_PRIVADA",
    areaAtuacao: "Coleta Seletiva e Limpeza Urbana",
    ocorrenciasAtendidas: 27,
  },
]

export const categoriasMock = [
  "Limpeza Urbana",
  "Iluminação Pública",
  "Mobilidade e Acessibilidade",
  "Infraestrutura de Ruas",
  "Drenagem e Saneamento",
  "Praças e Espaços Públicos",
  "Arborização e Meio Ambiente",
]
