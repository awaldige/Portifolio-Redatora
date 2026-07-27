# ✍️ Portfólio de Copywriting & Redação

Um web app moderno, performático e totalmente gerenciável desenvolvido para o portfólio de uma profissional de Redação e Copywriting. O projeto conta com um painel administrativo integrado (headless CMS) para dar total autonomia na gestão de textos, cases de sucesso e mídias.

> 🌐 **Demonstração Online:** [https://portifolio-copywrite-nu.vercel.app](https://portifolio-copywrite-nu.vercel.app)
> 
> ⏳ **Status do Projeto:** Projeto de Portfólio / Aguardando dados finais do cliente.

---

## 📸 Imagens do Projeto

> *Substitua os caminhos abaixo pelas imagens/prints da tela do seu projeto salvos na pasta `public/`.*

| Tela Principal | Painel CMS (Sanity) |
| :---: | :---: |
| ![Home Page](./public/preview-home.png) | ![Sanity Studio](./public/preview-studio.png) |

---

## 🚀 Tecnologias Utilizadas

O ecossistema do projeto foi escolhido focando em alta performance (SEO), experiência do usuário (UX/UI) e facilidade de gerenciamento:

*   **Next.js (App Router):** Framework React para produção com renderização híbrida rápida e otimizada.
*   **Sanity CMS:** Plataforma de conteúdo headless que permite ao cliente gerenciar cases de forma totalmente visual e dinâmica.
*   **Tailwind CSS:** Framework utilitário para estilização fluida, responsiva e moderna.
*   **TypeScript:** Garantia de código robusto, tipado e escalável.
*   **Vercel:** Deploy e hospedagem de alta disponibilidade e baixa latência.

---

## ✨ Funcionalidades em Destaque

*   **Gestão de Cases Inteligente:** Suporte dinâmico para exibição de mídias através de links externos (YouTube/Vimeo) ou uploads diretos de arquivos de vídeo próprios (`.mp4`).
*   **Painel Administrativo Isolado:** Rota dedicada `/studio` integrada com o Sanity para edição sem atrito.
*   **Foco na Conversão:** Botão flutuante do WhatsApp otimizado e configurado via código para se ocultar automaticamente no painel de administração, garantindo que a usabilidade da cliente não seja prejudicada.
*   **Interface Mobile-First:** Design fluido e focado na melhor experiência de leitura para potenciais contratantes.

---

## 🛠️ Como Executar Localmente

Se quiser rodar o projeto na sua máquina para testes:

1. Clone o repositório:
   ```bash
   git clone [https://github.com/awaldige/Portifolio-Redatora.git](https://github.com/awaldige/Portifolio-Redatora.git)
Instale as dependências:

Bash
npm install
Crie um arquivo .env.local na raiz do projeto e configure suas credenciais do Sanity:

Snippet de código
NEXT_PUBLIC_SANITY_PROJECT_ID=seu_project_id
NEXT_PUBLIC_SANITY_DATASET=production
Rode o servidor de desenvolvimento:

Bash
npm run dev
Acesse http://localhost:3000 para visualizar a aplicação localmente ou http://localhost:3000/studio para o painel do Sanity.

Desenvolvido com excelência por AW Technology ⚡
