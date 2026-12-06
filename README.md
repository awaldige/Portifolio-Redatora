# ✍️ Portfólio de Copywriting & Redação

Portfólio web demonstrativo desenvolvido para apresentar trabalhos, serviços, projetos, cases e conteúdos de uma profissional de Redação e Copywriting.

O projeto utiliza uma arquitetura moderna baseada em **Next.js, React, TypeScript, Sanity CMS e Supabase**, reunindo gerenciamento de conteúdo, apresentação dinâmica de projetos e um painel administrativo próprio.

Desenvolvido por **AW TECHNOLOGY**, o projeto demonstra a aplicação de tecnologias Full Stack na construção de uma solução web moderna, responsiva e gerenciável.

---

## 🌐 Demonstração Online

🚀 **Acesse o portfólio:**

👉 https://portfolio-copywriter-br.vercel.app/

**Status:** versão pública do portfólio disponível online. As melhorias administrativas mais recentes foram desenvolvidas e validadas localmente.

## 📸 Pré-visualização

### 🏠 Página Inicial

Apresentação do portfólio, serviços e principais informações profissionais.

<img width="1342" height="644" alt="Página inicial do portfólio" src="https://github.com/user-attachments/assets/08944dc0-03ae-485a-9ba2-9d7ed783a964" />

### ✍️ Trabalhos e Projetos

Seção dedicada à apresentação dos trabalhos, projetos e conteúdos desenvolvidos.

<img width="1359" height="653" alt="Seção de trabalhos e projetos" src="https://github.com/user-attachments/assets/d0e5d016-75f9-445d-8c07-c0854b660eb0" />

### 📚 Cases e Conteúdos

Visualização dos conteúdos e cases apresentados de forma dinâmica no portfólio.

<img width="1346" height="645" alt="Cases e conteúdos do portfólio" src="https://github.com/user-attachments/assets/d924050a-09fc-4cbe-aac1-5cb373c7f783" />

### 🛠️ Sanity Studio

Painel de gerenciamento de conteúdo editorial.

👉 https://portfolio-copywriter-br.vercel.app/studio

<img width="1366" height="627" alt="Painel administrativo do Sanity Studio" src="https://github.com/user-attachments/assets/d591632b-49b6-4c71-af70-e2333a804cec" />

---

## ✨ Sobre o Projeto

O projeto foi desenvolvido para demonstrar a criação de uma presença digital profissional para uma especialista em **Redação e Copywriting**.

A aplicação permite apresentar trabalhos, serviços, cases e conteúdos de maneira organizada, com uma interface responsiva e foco na experiência do usuário.

A arquitetura utiliza duas soluções complementares para gerenciamento:

- **Sanity CMS:** gerenciamento de conteúdos editoriais e utilização do Sanity Studio.
- **Supabase:** armazenamento e gerenciamento dos projetos apresentados no portfólio, com banco de dados PostgreSQL, autenticação e armazenamento de imagens.

Além da área pública, o projeto possui um painel administrativo próprio para edição e publicação dos projetos demonstrativos.

---

## 🚀 Funcionalidades

### Área pública

- ✍️ Apresentação profissional de serviços de Copywriting e Redação.
- 📚 Exibição dinâmica de trabalhos e projetos.
- 📝 Apresentação de cases e conteúdos.
- 🎥 Suporte para vídeos externos.
- 🎬 Suporte para arquivos de vídeo próprios (`.mp4`).
- 📱 Interface responsiva para dispositivos móveis.
- 💬 Botão flutuante de contato via WhatsApp.
- 🔒 Ocultação automática do botão de WhatsApp nas áreas administrativas.
- ⚡ Otimização de imagens com `next/image`.
- 🔍 Estrutura preparada para boas práticas de SEO.

### Gerenciamento de conteúdo — Sanity CMS

- 🛠️ Sanity Studio integrado à aplicação.
- ✍️ Gerenciamento de conteúdos editoriais.
- 📚 Organização de textos, cases e informações do portfólio.
- 🖼️ Gerenciamento de mídias através do CMS.

### Painel administrativo — Supabase

- 🔐 Autenticação administrativa.
- 🛡️ Verificação de permissões de administrador.
- 📊 Dashboard com listagem e indicadores de projetos.
- ✏️ Edição de informações dos projetos.
- 🔗 Gerenciamento de títulos, descrições e slugs.
- 🖼️ Gerenciamento de URLs das imagens de capa.
- 🎥 Campo para links de vídeos.
- 📝 Edição do conteúdo dos projetos.
- 🌐 Controle de publicação e rascunhos.
- 🔒 Proteção das operações administrativas por autenticação e políticas RLS.

---

## 🏗️ Arquitetura do Projeto

O projeto utiliza uma arquitetura baseada no Next.js App Router, com integração a serviços externos para gerenciamento de conteúdo e dados.

### Estrutura principal

```text
Portifolio-Redatora/
│
├── app/
│   ├── admin/
│   │   ├── dashboard/
│   │   ├── projetos/
│   │   └── ...
│   │
│   ├── api/
│   │   └── admin/
│   │       └── projetos/
│   │
│   ├── projetos/
│   │   └── [slug]/
│   │
│   ├── studio/
│   │
│   ├── page.tsx
│   └── layout.tsx
│
├── components/
│   ├── admin/
│   ├── WhatsAppButton.tsx
│   └── ...
│
├── lib/
│   └── supabase/
│       ├── admin.ts
│       ├── client.ts
│       └── server.ts
│
├── sanity/
│   └── ...
│
├── public/
│   └── ...
│
├── proxy.ts
├── next.config.ts
├── package.json
├── tsconfig.json
├── importar-projetos-supabase.sql
└── README.md
```

A estrutura apresenta os principais diretórios e arquivos da aplicação. Arquivos auxiliares e configurações adicionais foram omitidos para facilitar a leitura.

---

## 🛠️ Tecnologias Utilizadas

### Frontend

- **Next.js 16** — Framework React para aplicações web.
- **React 19** — Biblioteca para construção de interfaces.
- **TypeScript** — Tipagem estática.
- **Tailwind CSS 4** — Estilização e responsividade.

### Gerenciamento de conteúdo

- **Sanity CMS** — CMS headless para gerenciamento editorial.
- **Sanity Studio** — Interface administrativa de conteúdo.

### Backend e banco de dados

- **Supabase** — Plataforma de backend.
- **PostgreSQL** — Banco de dados relacional.
- **Supabase Auth** — Autenticação administrativa.
- **Supabase Storage** — Armazenamento de imagens.
- **Row Level Security (RLS)** — Controle de acesso aos dados.

### Segurança e integração

- **@supabase/ssr** — Integração do Supabase com renderização no servidor.
- **@supabase/supabase-js** — Cliente JavaScript do Supabase.
- **Next.js Proxy** — Atualização da sessão de autenticação.
- **Validação de permissões administrativas** — Proteção das operações restritas.

### Deploy e controle de versão

- **Vercel** — Hospedagem da aplicação.
- **Git** — Controle de versão.
- **GitHub** — Repositório do projeto.

---

## 🔐 Painéis Administrativos

O projeto possui duas áreas administrativas com finalidades diferentes.

### 1. Sanity Studio

Rota:

```text
/studio
```

Acesso local:

```text
http://localhost:3000/studio
```

Utilizado para gerenciamento de conteúdo editorial através do Sanity CMS.

### 2. Painel administrativo próprio

Rota:

```text
/admin
```

Acesso local:

```text
http://localhost:3000/admin
```

O painel próprio utiliza Supabase Auth para autenticação e oferece:

- Dashboard administrativo.
- Listagem de projetos.
- Indicadores de projetos publicados e rascunhos.
- Edição de projetos.
- Atualização de informações e conteúdo.
- Controle de publicação.

O acesso administrativo é restrito a usuários autorizados. A verificação de permissões também é realizada no servidor e nas operações da API.

---

## 🛡️ Segurança

A aplicação utiliza mecanismos de proteção para separar as operações públicas das administrativas.

Entre as medidas implementadas estão:

- Autenticação administrativa pelo Supabase Auth.
- Verificação da função administrativa por `app_metadata`.
- Proteção das páginas administrativas.
- Verificação de autorização nas rotas da API.
- Políticas de segurança em nível de linha (RLS).
- Restrição de operações administrativas no banco de dados.
- Restrição de operações no bucket de armazenamento.
- Utilização de variáveis de ambiente para configurações sensíveis.

As credenciais administrativas e chaves privadas não devem ser inseridas diretamente no código-fonte ou publicadas no repositório.

---

## 🎯 Foco do Projeto

O desenvolvimento prioriza:

- ⚡ Performance.
- 📱 Responsividade.
- 🎨 Experiência visual.
- 🧭 Navegação intuitiva.
- 🔍 Boas práticas de SEO.
- ✍️ Apresentação profissional de conteúdo.
- 💬 Facilidade de contato.
- 🛠️ Gerenciamento administrativo.
- 🔐 Controle de acesso.
- 📈 Possibilidade de evolução contínua.

---

## 🛠️ Como Executar Localmente

### 1. Clonar o repositório

```bash
git clone https://github.com/awaldige/Portifolio-Redatora.git
```

Entre na pasta:

```bash
cd Portifolio-Redatora
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

Crie um arquivo chamado `.env.local` na raiz do projeto.

Configure as variáveis necessárias:

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=seu_project_id
NEXT_PUBLIC_SANITY_DATASET=production

# Supabase
NEXT_PUBLIC_SUPABASE_URL=sua_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_publica_supabase
```

Utilize os valores correspondentes aos seus próprios projetos e ambientes.

**Importante:**

- Não compartilhe o arquivo `.env.local`.
- Não publique chaves privadas ou credenciais administrativas.
- Não coloque a `service_role key` em variáveis públicas.
- O `.env.local` deve permanecer fora do controle de versão.

### 4. Executar o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

Rotas principais:

| Área | Endereço local |
|---|---|
| Página inicial | `http://localhost:3000` |
| Sanity Studio | `http://localhost:3000/studio` |
| Painel administrativo | `http://localhost:3000/admin` |
| Dashboard | `http://localhost:3000/admin/dashboard` |

O funcionamento completo dos painéis depende da configuração dos respectivos serviços externos.

---

## 🧪 Verificações Técnicas

Durante o desenvolvimento e a revisão do projeto foram realizadas verificações de qualidade:

```bash
npx tsc --noEmit
```

Verificação de tipagem TypeScript.

```bash
npm run lint
```

Análise estática do código com ESLint.

```bash
npm run build
```

Compilação otimizada para produção.

```bash
git diff --check
```

Verificação de problemas de formatação nas alterações do Git.

As verificações finais foram concluídas sem erros.

---

## 🚀 Deploy

A versão pública do portfólio está hospedada na Vercel:

👉 https://portfolio-copywriter-br.vercel.app/

Para publicar uma versão atualizada, é necessário configurar as variáveis de ambiente correspondentes na plataforma de hospedagem e realizar um novo deploy.

As funcionalidades administrativas mais recentes foram validadas localmente e dependem da configuração correta do Supabase no ambiente publicado.

---

## 📌 Status do Projeto

**Projeto demonstrativo — AW TECHNOLOGY.**

O portfólio apresenta uma solução web Full Stack com:

- Interface pública responsiva.
- Gerenciamento editorial com Sanity CMS.
- Banco de dados PostgreSQL através do Supabase.
- Autenticação administrativa.
- Painel próprio para gerenciamento de projetos.
- Armazenamento de imagens.
- Proteção de operações administrativas.
- Otimização e validação técnica.

O projeto tem finalidade de estudo, demonstração de habilidades e apresentação de soluções desenvolvidas pela AW TECHNOLOGY. Não representa uma plataforma comercial de produção de uma cliente real.

---

## 👨‍💻 Desenvolvido por
**André Waldige**  Desenvolvedor Full Stack

**AW TECHNOLOGY** — Marca voltada ao desenvolvimento de soluções inteligentes em software para negócios.

### 🔗 Links

- 🌐 Portfólio: https://andre-waldige.vercel.app/
- 💻 GitHub: https://github.com/awaldige
- 💼 LinkedIn: https://www.linkedin.com/in/andre-waldige-dev
- 📱 Instagram: https://www.instagram.com/awtechnologybr/

---

## 📄 Licença e finalidade

Este projeto foi desenvolvido para fins de estudo, portfólio e demonstração de habilidades em desenvolvimento Full Stack.

Os conteúdos e registros utilizados na demonstração não devem ser interpretados como dados reais de clientes ou uma operação comercial ativa.

⭐ Se este projeto foi útil ou interessante para você, considere deixar uma estrela no repositório.