// app/projetos/[slug]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { client } from '@/sanity/lib/client';
import { PortableText } from '@portabletext/react';

interface ProjetoProps {
  params: Promise<{ slug: string }>;
}

// Função para buscar os dados do projeto no Sanity usando o slug
async function getProject(slug: string) {
  const query = `*[_type == "project" && slug.current == $slug][0] {
    title,
    "imageUrl": mainImage.asset->url,
    body,
    videoUrl,
    "galleryUrls": gallery[].asset->url
  }`;

  const data = await client.fetch(query, { slug });
  return data;
}

export default async function ProjetoPage({ params }: ProjetoProps) {
  const { slug } = await params;
  const project = await getProject(slug);

  // Se o projeto não existir no Sanity, joga para a página 404
  if (!project) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-white text-slate-900 py-16 px-6 antialiased">
      <div className="max-w-3xl mx-auto">
        
        {/* Link para voltar */}
        <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors mb-8 inline-block">
          ← Voltar para a Home
        </Link>

        {/* Título do Projeto Dinâmico */}
        <h1 className="text-3xl md:text-5xl font-bold text-slate-950 tracking-tight mb-4">
          {project.title}
        </h1>
        
        <p className="text-sm text-slate-500 mb-8">Case de estudo focado em redação criativa</p>

        {/* Imagem Principal Dinâmica */}
        {project.imageUrl ? (
          <div className="w-full aspect-video rounded-2xl mb-10 overflow-hidden border border-slate-200 shadow-xs">
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-full aspect-video bg-slate-100 rounded-2xl mb-10 flex items-center justify-center text-slate-400 border border-slate-200">
            [ Sem imagem cadastrada ]
          </div>
        )}

        {/* Conteúdo de Texto Real vindo do Sanity */}
        <div className="prose prose-slate lg:prose-lg max-w-none mb-12 prose-headings:font-bold prose-headings:text-slate-950 prose-p:leading-relaxed prose-p:text-slate-700">
          <PortableText value={project.body} />
        </div>

        {/* Seção de Vídeo condicional (só renderiza se existir no Sanity) */}
        {project.videoUrl && (
          <div className="mb-12 border-t border-slate-200 pt-8">
            <h3 className="text-xl font-bold text-slate-950 mb-4">Vídeo Relacionado</h3>
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center">
              <a 
                href={project.videoUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-blue-500 hover:underline font-medium text-sm md:text-base"
              >
                Acessar material complementar em vídeo ↗
              </a>
            </div>
          </div>
        )}

        {/* Galeria Condicional */}
        {project.galleryUrls && project.galleryUrls.length > 0 && (
          <div className="mb-12 border-t border-slate-200 pt-8">
            <h3 className="text-xl font-bold text-slate-950 mb-4">Imagens do Case</h3>
            <div className="grid grid-cols-2 gap-4">
              {project.galleryUrls.map((url: string, index: number) => (
                <div key={index} className="aspect-square bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                  <img src={url} alt={`Evidência ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </article>
  );
}