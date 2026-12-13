export type StatusOcorrencia =
  "PENDENTE" | "ENCAMINHADO" | "EM_ANDAMENTO" | "RESOLVIDO"

export interface OcorrenciaMock {
  id: number
  titulo: string
  descricao: string
  categoria: string
  bairro: string
  latitude: number
  longitude: number
  status: StatusOcorrencia
  fotoUrl: string
  dataCriacao: string
  autorNome: string
  responsavel?: string
  historico: {
    status: StatusOcorrencia
    data: string
    observacao: string
  }[]
}

export interface ParceiroMock {
  id: number
  nome: string
  tipo: "ORGAO_PUBLICO" | "EMPRESA_PRIVADA"
  areaAtuacao: string
  ocorrenciasAtendidas: number
}