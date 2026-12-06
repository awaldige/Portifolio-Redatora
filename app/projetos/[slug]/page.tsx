import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { createSupabaseServerClient } from '@/lib/supabase/server'

interface ProjetoProps {
  params: Promise<{ slug: string }>
}

async function getProject(slug: string) {
  const supabase = await createSupabaseServerClient()

  const { data, error } = await supabase
    .from('projects')
    .select('id, title, slug, description, content, cover_image, video_url')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle()

  if (error) {
    console.error('Erro ao buscar projeto no Supabase:', error.code)
    throw new Error('Não foi possível carregar o projeto.')
  }

  return data
}

export default async function ProjetoPage({ params }: ProjetoProps) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#243b32] antialiased">

      {/* CABEÇALHO */}
      <header className="border-b border-[#e7e4da]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="group">
            <span className="block text-lg font-semibold tracking-[0.16em] text-[#244b3c]">
              PORTFÓLIO CRIATIVO
            </span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.25em] text-[#9a8255]">
              Copywriting & Conteúdo
            </span>
          </Link>

          <Link
            href="/"
            className="rounded-full border border-[#d8d5c9] px-5 py-2.5 text-sm font-medium text-[#355343] transition-all hover:border-[#355343] hover:bg-[#355343] hover:text-white"
          >
            ← Voltar ao portfólio
          </Link>
        </div>
      </header>

      {/* IDENTIFICAÇÃO DO PROJETO */}
      <section className="mx-auto max-w-5xl px-6 pb-12 pt-16 text-center sm:pt-24">
        <div className="mb-7 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#b49a68]" />
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a8255]">
            Projeto demonstrativo
          </span>
          <span className="h-px w-8 bg-[#b49a68]" />
        </div>

        <h1 className="mx-auto max-w-4xl font-serif text-4xl font-medium leading-tight tracking-tight text-[#244b3c] sm:text-5xl lg:text-6xl">
          {project.title}
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#77776d] sm:text-lg">
          {project.description ||
            'Um estudo conceitual de redação, comunicação e estratégia de conteúdo.'}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full bg-[#e9ede6] px-4 py-2 text-xs font-medium tracking-wide text-[#355343]">
            Estudo de comunicação
          </span>
          <span className="rounded-full border border-[#ded9ca] px-4 py-2 text-xs font-medium tracking-wide text-[#827657]">
            Portfólio demonstrativo
          </span>
        </div>
      </section>

      {/* IMAGEM PRINCIPAL */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-2xl border border-[#e7e2d6] bg-white p-2 shadow-[0_20px_60px_rgba(38,57,45,0.08)]">
          {project.cover_image ? (
           <Image
           src={project.cover_image}
           alt={`Imagem ilustrativa do projeto ${project.title}`}
           width={1200}
           height={800}
           sizes="(max-width: 768px) 100vw, 1200px"
           className="max-h-[680px] w-full rounded-xl object-cover"
           />
          ) : (
            <div className="flex min-h-[300px] items-center justify-center rounded-xl bg-[#e9ede6] text-sm text-[#718174]">
              Imagem demonstrativa não disponível
            </div>
          )}
        </div>
        <p className="mt-4 text-center text-xs tracking-wide text-[#929084]">
          Apresentação visual do projeto conceitual
        </p>
      </section>

      {/* CONTEÚDO */}
      <section className="mx-auto max-w-4xl px-6 pb-24 pt-20 sm:pt-28">
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9a8255]">
            Sobre o projeto
          </span>
          <div className="mx-auto mt-5 h-px w-14 bg-[#b49a68]" />
        </div>

        <div className="prose prose-lg mx-auto max-w-none
          prose-headings:font-serif prose-headings:font-medium
          prose-headings:text-[#244b3c]
          prose-p:leading-8 prose-p:text-[#62665e]
          prose-strong:text-[#355343]
          prose-a:text-[#8d754b]
          prose-li:text-[#62665e]
          prose-blockquote:border-[#b49a68]
          prose-blockquote:text-[#77776d]">

          <PortableText value={project.content ?? []} />
        </div>

        {project.video_url && (
          <div className="mt-16 rounded-2xl border border-[#e5e0d4] bg-white p-7 text-center sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8255]">
              Material complementar
            </span>
            <p className="mt-3 text-sm text-[#77776d]">
              Conteúdo adicional deste projeto demonstrativo.
            </p>
            <a
              href={project.video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-[#294c3d] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1d392d]"
            >
              Assistir conteúdo →
            </a>
          </div>
        )}
      </section>

      {/* AVISO DEMONSTRATIVO */}
      <section className="border-y border-[#e5e0d4] bg-[#eeeee6]">
        <div className="mx-auto max-w-4xl px-6 py-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a8255]">
            Transparência
          </span>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#686d63]">
            Este material faz parte de um portfólio de demonstração.
            Os projetos apresentados são conceituais e não representam
            resultados comerciais atribuídos a clientes reais.
          </p>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#244536] px-6 py-12 text-center text-white">
        <Link
          href="/"
          className="text-sm font-semibold tracking-[0.18em] transition-colors hover:text-[#d6c29a]"
        >
          PORTFÓLIO CRIATIVO
        </Link>

        <p className="mt-3 text-xs tracking-wide text-white/60">
          Copywriting & Conteúdo
        </p>

        <div className="mx-auto my-7 h-px max-w-16 bg-[#b49a68]" />

        <Link
          href="/"
          className="text-sm text-white/75 transition-colors hover:text-white"
        >
          ← Conhecer outros projetos
        </Link>

                <div className="mt-8">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} · Portfólio demonstrativo
          </p>
          <p className="mt-3 text-[10px] font-semibold tracking-[0.2em] text-[#d6c29a]">
          DESENVOLVIDO POR AW TECHNOLOGY </p>
        </div>
      </footer>
    </main>
  )
}
