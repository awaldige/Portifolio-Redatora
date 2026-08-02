# ✍️ Portfólio de Copywriting & Redação

Um portfólio web moderno, performático e totalmente gerenciável, desenvolvido para apresentar trabalhos, serviços, projetos, cases e conteúdos de uma profissional de Redação e Copywriting.

O projeto utiliza uma arquitetura moderna baseada em **Next.js** e **Sanity CMS**, permitindo que os conteúdos do portfólio sejam gerenciados de forma dinâmica através de um painel administrativo.

---

## 🌐 Demonstração Online

🚀 **Acesse o portfólio:**

👉 https://portfolio-copywriter-br.vercel.app/

🟢 **Status:** Portfólio publicado e disponível online.

## 📸 Pré-visualização

Confira algumas telas do projeto em produção:

### 🏠 Página Inicial

Apresentação do portfólio, serviços e principais informações profissionais.

<img width="1342" height="644" alt="image" src="https://github.com/user-attachments/assets/08944dc0-03ae-485a-9ba2-9d7ed783a964" />


---

### ✍️ Trabalhos e Projetos

Seção dedicada à apresentação dos trabalhos, projetos e conteúdos desenvolvidos.

<img width="1359" height="653" alt="Seção de trabalhos e projetos" src="https://github.com/user-attachments/assets/d0e5d016-75f9-445d-8c07-c0854b660eb0" />

---

### 📚 Cases e Conteúdos

Visualização dos conteúdos e cases apresentados de forma dinâmica no portfólio.

<img width="1346" height="645" alt="Cases e conteúdos do portfólio" src="https://github.com/user-attachments/assets/d924050a-09fc-4cbe-aac1-5cb373c7f783" />

---
### 🛠️ Painel Administrativo — Sanity Studio

🚀 **Acesse o painel administrativo:**

👉 https://portfolio-copywriter-br.vercel.app/studio

O **Sanity Studio** funciona como painel administrativo do portfólio, permitindo gerenciar e editar conteúdos de forma dinâmica, incluindo textos, projetos, cases e mídias.

<img width="1366" height="627" alt="Painel administrativo do Sanity Studio" src="https://github.com/user-attachments/assets/d591632b-49b6-4c71-af70-e2333a804cec" />

---
## ✨ Sobre o Projeto

O projeto foi desenvolvido para criar uma presença digital profissional para uma especialista em **Redação e Copywriting**, apresentando seus trabalhos e experiências de forma moderna, organizada e visualmente atrativa.

A aplicação foi projetada para permitir a atualização contínua dos conteúdos através do **Sanity CMS**, possibilitando o gerenciamento de textos, cases, mídias e demais informações do portfólio sem a necessidade de alterar diretamente o código da aplicação.

O projeto também possui uma interface responsiva, desenvolvida com foco em **experiência do usuário (UX)**, **design moderno**, **performance** e **conversão de visitantes em potenciais clientes**.

---

## 🚀 Funcionalidades

- ✍️ Apresentação profissional de serviços de Copywriting e Redação
- 📚 Exibição dinâmica de trabalhos e cases
- 📝 Gerenciamento de conteúdo através do Sanity CMS
- 🖼️ Gerenciamento de mídias e conteúdos visuais
- 🎥 Suporte para vídeos externos
- 🎬 Suporte para arquivos de vídeo próprios (`.mp4`)
- 🛠️ Painel administrativo integrado ao Sanity Studio
- 📱 Interface responsiva e adaptada para dispositivos móveis
- 💻 Design moderno e intuitivo
- 💬 Botão flutuante de contato via WhatsApp
- 🎯 Interface desenvolvida com foco na experiência do usuário e conversão
- 🔒 Botão de WhatsApp ocultado automaticamente dentro do painel administrativo
- ⚡ Estrutura otimizada para performance
- 🔍 Estrutura preparada para boas práticas de SEO

---

## 🏗️ Arquitetura do Projeto

O projeto utiliza uma arquitetura moderna baseada em **Next.js** e **Sanity CMS**.

```text
Portifolio-Redatora/
│
├── app/
│   ├── studio/
│   ├── ...
│
├── components/
│   ├── ...
│
├── lib/
│   ├── ...
│
├── sanity/
│   ├── ...
│
├── public/
│   ├── preview-home.png
│   ├── preview-studio.png
│   └── ...
│
├── package.json
├── next.config.ts
├── tsconfig.json
├── .env.example
└── README.md
A aplicação utiliza o Sanity CMS como camada de gerenciamento de conteúdo, permitindo que os dados do portfólio sejam atualizados de forma dinâmica.
________________________________________
🛠️ Tecnologias Utilizadas
Frontend
•	Next.js — Framework React para aplicações web modernas 
•	React — Biblioteca para construção da interface 
•	TypeScript — Tipagem estática e segurança no desenvolvimento 
•	Tailwind CSS — Estilização responsiva e moderna 
CMS
•	Sanity CMS — Gerenciamento de conteúdo headless 
•	Sanity Studio — Painel administrativo para gerenciamento do conteúdo 
Deploy
•	Vercel — Deploy e hospedagem da aplicação 
Controle de versão
•	Git 
•	GitHub 
________________________________________
🎯 Foco do Projeto
O projeto foi desenvolvido com foco em:
•	⚡ Performance 
•	📱 Responsividade 
•	🎨 Experiência visual 
•	🧭 Navegação intuitiva 
•	🔍 SEO 
•	✍️ Apresentação profissional de conteúdo 
•	💬 Geração de contatos 
•	🛠️ Facilidade de gerenciamento 
•	📈 Possibilidade de evolução contínua 
________________________________________
📝 Gerenciamento de Conteúdo
O conteúdo do portfólio é gerenciado através do Sanity CMS.
O painel administrativo pode ser acessado através da rota:
/studio
Em ambiente local:
http://localhost:3000/studio
O Sanity permite gerenciar dinamicamente os conteúdos utilizados pelo portfólio, proporcionando maior autonomia e flexibilidade para futuras atualizações.
________________________________________
🎥 Gestão de Mídias
O projeto oferece suporte para diferentes formatos de conteúdo visual.
Entre as possibilidades estão:
•	🎥 Vídeos hospedados externamente 
•	▶️ Integração com YouTube 
•	🎬 Integração com Vimeo 
•	📁 Arquivos de vídeo próprios (.mp4) 
•	🖼️ Imagens e demais mídias utilizadas nos projetos 
Essa estrutura permite apresentar diferentes tipos de trabalhos e cases de forma dinâmica.
________________________________________
💬 Contato via WhatsApp
O portfólio possui um botão de contato flutuante via WhatsApp, facilitando o contato de potenciais clientes.
O botão é configurado para permanecer disponível na página pública do portfólio e ser ocultado automaticamente dentro do painel administrativo do Sanity Studio.
Dessa forma, a experiência de gerenciamento do conteúdo permanece limpa e sem elementos desnecessários.
________________________________________
🚀 Deploy
A aplicação está publicada e hospedada na Vercel.
🌐 Produção
👉 https://portfolio-copywriter-br.vercel.app/
________________________________________
🛠️ Como Executar Localmente
1. Clone o repositório
git clone https://github.com/awaldige/Portifolio-Redatora.git
Entre na pasta do projeto:
cd Portifolio-Redatora
________________________________________
2. Instale as dependências
npm install
________________________________________
3. Configure as variáveis de ambiente
Crie um arquivo:
.env.local
na raiz do projeto.
Configure as variáveis necessárias para o Sanity:
NEXT_PUBLIC_SANITY_PROJECT_ID=seu_project_id
NEXT_PUBLIC_SANITY_DATASET=production
⚠️ Nunca publique credenciais ou informações sensíveis no GitHub.
________________________________________
4. Execute o servidor de desenvolvimento
npm run dev
A aplicação estará disponível em:
http://localhost:3000
O painel administrativo do Sanity Studio estará disponível em:
http://localhost:3000/studio
________________________________________
📂 Estrutura de Conteúdo
O Sanity CMS permite organizar e gerenciar os conteúdos utilizados pelo portfólio.
A estrutura foi pensada para facilitar a publicação e atualização de:
•	✍️ Textos 
•	📚 Cases 
•	🎯 Projetos 
•	🖼️ Imagens 
•	🎥 Vídeos 
•	📝 Conteúdos profissionais 
Essa abordagem permite que o portfólio evolua continuamente sem depender de alterações manuais diretamente no código-fonte.
________________________________________
📌 Status do Projeto
🟢 Publicado e disponível online
O portfólio está em produção e pode ser acessado publicamente.
O projeto permanece em evolução contínua e poderá receber novas funcionalidades, melhorias de interface, otimizações de performance e atualizações de conteúdo.
________________________________________
👨‍💻 Desenvolvido por
André Waldige
Desenvolvedor Full Stack
AW TECHNOLOGY — Marca em desenvolvimento voltada para soluções inteligentes em software para negócios.
🔗 Links
•	🌐 Portfólio: https://andre-waldige.vercel.app/ 
•	💻 GitHub: https://github.com/awaldige 
•	💼 LinkedIn: https://www.linkedin.com/in/andre-waldige-dev 
•	📱 Instagram AW TECHNOLOGY: https://www.instagram.com/awtechnologybr/ 
________________________________________
📄 Licença
Este projeto foi desenvolvido para fins de estudo, portfólio e demonstração de habilidades em desenvolvimento Full Stack.
⭐ Se este projeto foi útil ou interessante para você, considere deixar uma estrela no repositório.
