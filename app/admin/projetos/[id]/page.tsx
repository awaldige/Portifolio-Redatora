import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { ProjectEditor } from '@/components/admin/ProjectEditor'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { isAdmin } from '@/lib/supabase/admin'

interface EditarProjetoProps {
  params: Promise<{ id: string }>
}

export default async function EditarProjetoPage({
  params,
}: EditarProjetoProps) {
  const admin = await isAdmin()

  if (!admin) {
    redirect('/admin')
  }

  const { id } = await params

  const supabase = await createSupabaseServerClient()

  const { data: project, error } = await supabase
    .from('projects')
    .select(
      'id, title, slug, description, content, cover_image, video_url, published'
    )
    .eq('id', id)
    .maybeSingle()

  if (error) {
    console.error('Erro ao buscar projeto:', error.code)
    throw new Error('Não foi possível carregar o projeto.')
  }

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#f5f3ee]">
      <header className="border-b border-[#e7e2d8] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-sm font-semibold text-[#244b3c]">
              AW TECHNOLOGY
            </p>
            <p className="text-xs text-[#899087]">
              Administração do portfólio demonstrativo
            </p>
          </div>

          <Link
            href="/admin/dashboard"
            className="rounded-full border border-[#d8d5c9] px-4 py-2 text-sm font-medium text-[#355343] transition hover:bg-[#244b3c] hover:text-white"
          >
            Voltar ao painel
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8255]">
            Gerenciamento demonstrativo
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-[#244b3c]">
            Editar projeto
          </h1>

          <p className="mt-2 text-sm text-[#68756c]">
            Atualize as informações do projeto de demonstração.
          </p>

          <p className="mt-4 text-sm font-medium text-[#38634d]">
            Projeto: {project.title}
          </p>
        </div>

        <ProjectEditor project={project} />
      </div>
    </main>
  )
}