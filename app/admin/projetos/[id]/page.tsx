
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { ProjectEditor } from '@/components/admin/ProjectEditor'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { getAdminRole } from '@/lib/supabase/admin'

interface EditarProjetoProps {
  params: Promise<{ id: string }>
}

export default async function EditarProjetoPage({
  params,
}: EditarProjetoProps) {
  const role = await getAdminRole()

  if (!role) {
    redirect('/admin')
  }

  const admin = role === 'admin'
  const { id } = await params

  const supabase = await createSupabaseServerClient()

  const projectQuery = supabase
    .from('projects')
    .select(
      'id, title, slug, description, content, cover_image, video_url, published'
    )
    .eq('id', id)

  const { data: project, error } = await (
    admin
      ? projectQuery
      : projectQuery.eq('published', true)
  ).maybeSingle()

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
            {admin ? 'Gerenciamento demonstrativo' : 'Visualização demonstrativa'}
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-[#244b3c]">
            {admin ? 'Editar projeto' : 'Visualizar projeto'}
          </h1>

          <p className="mt-2 text-sm text-[#68756c]">
            {admin
              ? 'Atualize as informações do projeto de demonstração.'
              : 'Esta conta possui acesso somente para leitura. Nenhuma alteração pode ser realizada.'}
          </p>

          <p className="mt-4 text-sm font-medium text-[#38634d]">
            Projeto: {project.title}
          </p>
        </div>

        {admin ? (
          <ProjectEditor project={project} />
        ) : (
          <section className="space-y-6 rounded-2xl border border-[#e7e2d8] bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#9a8255]">
                Nome do projeto
              </p>
              <h2 className="mt-2 text-xl font-semibold text-[#244b3c]">
                {project.title}
              </h2>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#9a8255]">
                Identificador
              </p>
              <p className="mt-2 text-sm text-[#68756c]">
                {project.slug}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#9a8255]">
                Descrição
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#68756c]">
                {project.description || 'Nenhuma descrição cadastrada.'}
              </p>
            </div>

            {project.cover_image && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#9a8255]">
                  Imagem de capa
                </p>

                <a
                  href={project.cover_image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-sm text-[#38634d] underline"
                >
                  Visualizar imagem
                </a>
              </div>
            )}

            {project.video_url && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#9a8255]">
                  Vídeo
                </p>

                <a
                  href={project.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-sm text-[#38634d] underline"
                >
                  Abrir vídeo do projeto
                </a>
              </div>
            )}

            <div className="rounded-xl border border-[#dce8dd] bg-[#f4f8f3] p-4">
              <p className="text-sm font-semibold text-[#38634d]">
                Acesso somente para leitura
              </p>
              <p className="mt-1 text-sm leading-6 text-[#68756c]">
                Os campos de edição e as operações de gerenciamento estão
                indisponíveis nesta conta.
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
