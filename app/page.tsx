import Link from 'next/link';
import { client } from '@/sanity/lib/client';

// Busca os projetos cadastrados no Sanity via GROQ
async function getProjects() {
  const query = `*[_type == "project"] | order(_createdAt desc) {
    "id": _id,
    title,
    "slug": slug.current,
    "imageUrl": mainImage.asset->url,
    description,
    categories[]->{ title }
  }`;

  const data = await client.fetch(query);
  return data;
}

export default async function Home() {
  const projects = await getProjects();

  return (
    // Fundo off-white/creme (#FDFBF7 ou similar via classes do Tailwind) para o ar elegante do mockup
    <main className="min-h-screen bg-[#FAF8F5] text-stone-900 antialiased selection:bg-amber-100">
      
      {/* Elementos visuais de fundo imitando linhas geométricas finas do mockup */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:44px_44px] pointer-events-none" />

      {/* Seção Hero / Introdução Premium */}
      <section className="relative max-w-5xl mx-auto px-6 pt-32 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/60 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-xs font-semibold tracking-widest text-amber-800 uppercase">
            Copywriter & Estrategista de Conteúdo
          </span>
        </div>
        
        {/* Título com Serif e visual elegante (Simulando o mockup "Transformando Ideias") */}
        <h1 className="text-4xl md:text-6xl font-serif font-light tracking-tight text-stone-950 max-w-4xl mx-auto leading-[1.15]">
          Transformando ideias em vendas. <br />
          <span className="font-serif italic text-amber-700 bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
            Seus textos não estão convertendo? Vamos mudar essa história agora.
          </span>
        </h1>
        
        <p className="mt-6 text-lg md:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed font-light">
         Design de alta performance focado em autoridade instantânea e conversão. Explore abaixo os cases que geraram resultados reais.
        </p>

        <div className="mt-8">
          <a 
            href="#portfolio" 
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-stone-900 hover:bg-amber-800 rounded-lg shadow-sm transition-all duration-300 group"
          >
            Explore meu trabalho
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Grade de Miniaturas dos Projetos */}
      <section id="portfolio" className="relative max-w-6xl mx-auto px-6 pb-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-stone-200/60 pb-6">
          <div>
            <h2 className="text-3xl font-serif text-stone-900">Cases em Destaque</h2>
            <p className="text-sm text-stone-500 mt-1">Trabalhos focados em experiência do usuário e retorno financeiro.</p>
          </div>
        </div>
        
        {projects.length === 0 ? (
          <div className="text-stone-500 text-center py-16 bg-white rounded-2xl border border-dashed border-stone-200 shadow-xs">
            <p className="font-light">Nenhum projeto publicado ainda. Acesse o painel para cadastrar!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project: any) => (
              <Link 
                key={project.id} 
                href={`/projetos/${project.slug}`}
                className="group block bg-white rounded-2xl overflow-hidden border border-stone-200/60 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                {/* Container da Imagem no estilo Mockup Escuro */}
                <div className="relative aspect-[4/3] w-full bg-[#13231F] overflow-hidden p-4 flex items-center justify-center">
                  <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px]" />
                  
                  {project.imageUrl ? (
                    <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl border border-white/10 group-hover:scale-[1.03] transition-transform duration-500">
                      <img 
                        src={project.imageUrl} 
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full rounded-lg bg-stone-800 flex items-center justify-center text-stone-500 text-xs font-medium uppercase tracking-wider">
                      Sem imagem de capa
                    </div>
                  )}

                  {/* Overlay discreto de "Ver Projeto" no hover */}
                  <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-xs">
                    <span className="px-4 py-2 bg-white text-stone-900 text-xs font-semibold tracking-wider uppercase rounded-md shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      Ver Projeto
                    </span>
                  </div>
                </div>
                
                {/* Detalhes e Metadados do Card */}
                <div className="p-6">
                  {/* Categorias dinâmicas se existirem no Sanity */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.categories?.map((cat: any, i: number) => (
                      <span key={i} className="text-[10px] font-bold tracking-wider text-stone-500 uppercase bg-stone-100 px-2 py-0.5 rounded">
                        {cat.title}
                      </span>
                    )) || (
                      <span className="text-[10px] font-bold tracking-wider text-amber-800 uppercase bg-amber-50 px-2 py-0.5 rounded">
                        Copywriting
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-serif font-medium text-stone-900 group-hover:text-amber-800 transition-colors duration-200 line-clamp-1">
                    {project.title}
                  </h3>
                  
                  <p className="mt-2 text-sm text-stone-600 line-clamp-2 font-light leading-relaxed">
                    {project.description || "Detalhamento de estratégia de conteúdo, tom de voz e métricas de conversão aplicadas."}
                  </p>

                  <div className="mt-5 pt-4 border-t border-stone-100 flex items-center text-xs font-medium text-amber-800 group-hover:text-amber-700 transition-colors">
                    <span>Acessar estudo de caso</span>
                    <svg className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Footer minimalista e elegante combinando com o fundo verde-escuro do mockup */}
      <footer className="bg-[#12221E] text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-light tracking-wide">
            &copy; {new Date().getFullYear()} Portfólio Criativo. Desenvolvido para Redatoras de Alta Performance.
          </p>
          <div className="flex gap-6 text-xs font-light">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </main>
  );
}