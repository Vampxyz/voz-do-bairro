# Voz do Bairro — Plataforma de Gestão e Soluções Urbanas

Plataforma colaborativa para registro, organização, encaminhamento e acompanhamento de demandas urbanas.

## Tecnologias Utilizadas

- Front-end: React (Vite), Tailwind CSS, Shadcn/ui e Leaflet (Mapas)
- Back-end: Python, Django, Django REST Framework (DRF) e SimpleJWT
- Banco de Dados e Arquivos: Supabase (PostgreSQL + Storage)

## Regras da Equipe (LEIA ANTES DE CODAR)

1. NUNCA faça alterações direto na branch main.
2. NUNCA instale bibliotecas ou pacotes novos sem avisar no grupo antes.
3. Edite apenas os arquivos dentro da pasta do seu módulo.
4. Antes de subir código, teste na sua máquina para garantir que não quebrou nada.

---

## Como rodar o projeto na sua máquina

### 1. Clonar o repositório
```
git clone https://github.com/Vampxyz/voz-do-bairro.git
cd voz-do-bairro
```

### 2. Configurar e rodar o Back-end (Django)

Entre na pasta do back-end e crie o ambiente virtual:
```
cd backend
python -m venv .venv
```

Ative o ambiente virtual:

- No Windows (PowerShell): `.venv\Scripts\Activate.ps1`
- No Windows (CMD): `.venv\Scripts\activate.bat`
- No Linux/Mac (Bash/Zsh): `source .venv/bin/activate`
- No Linux (Fish): `source .venv/bin/activate.fish`

Instale as dependências:
```
pip install -r requirements.txt
```

Crie o arquivo `.env` copiando o `.env.example` e preencha com as chaves enviadas no grupo.

Rode as migrações e inicie o servidor:

```
python manage.py migrate
python manage.py runserver
```

O back-end estará rodando em: `http://127.0.0.1:8000`

### 3. Configurar e rodar o Front-end (React)

Abra um novo terminal na raiz do projeto:

```
cd frontend
pnpm install
pnpm dev
```

_(Se não tiver pnpm instalado, use: `npm install` e `npm run dev`)_

O front-end estará rodando em: `http://localhost:5173`

---

## Comandos de Git que você vai usar todo dia

### Antes de começar a trabalhar (atualizar seu código):
```
git checkout main
git pull origin main
git checkout -b feat/nome-da-sua-tarefa
```

_(Se a sua branch já existir, use apenas: `git checkout feat/nome-da-sua-tarefa`)_

**Exemplos de tarefas**:
- encaminhamentos
- ocorrencias
- usuarios

### Quando terminar uma parte e quiser salvar no GitHub:
```
git status
git add .
git commit -m "Descreva brevemente o que você fez"
git push origin feat/nome-da-sua-tarefa
```

### Enviando para revisão (Pull Request):

1. Acesse o repositório no GitHub.
2. Clique no botão verde "Compare & pull request".
3. Escreva o que você fez e clique em "Create pull request".
4. Avise no grupo para fazermos a revisão e o merge na main.
