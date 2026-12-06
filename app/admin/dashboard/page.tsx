
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { getAdminRole } from '@/lib/supabase/admin'

export default async function AdminDashboardPage() {
  const role = await getAdminRole()

  if (!role) {
    redirect('/admin')
  }

  const admin = role === 'admin'
  const supabase = await createSupabaseServerClient()

  const projectsQuery = supabase
    .from('projects')
    .select('id, title, slug, description, published, created_at')

  const { data: projects, error } = await (
    admin
      ? projectsQuery
      : projectsQuery.eq('published', true)
  ).order('created_at', { ascending: false })

  const totalProjects = projects?.length ?? 0

  const publishedProjects = admin
    ? projects?.filter((project) => project.published).length ?? 0
    : totalProjects

  const draftProjects = admin
    ? totalProjects - publishedProjects
    : 0

  return (
    <main className="min-h-screen bg-[#f5f3ee]">
      <header className="border-b border-[#e7e2d8] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#244b3c] font-semibold text-white">
              A
            </div>

            <div>
              <p className="text-sm font-semibold text-[#244b3c]">
                AW TECHNOLOGY
              </p>
              <p className="text-xs text-[#899087]">
                Administração do portfólio
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[#edf3ee] px-4 py-2 text-xs font-semibold text-[#38634d]">
            {admin ? 'Administrador' : 'Visualizador'}
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8255]">
            Visão geral
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#244b3c]">
            Painel administrativo
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#68756c]">
            {admin
              ? 'Gerencie os projetos e conteúdos do ambiente demonstrativo.'
              : 'Visualize os projetos publicados no portfólio. Esta conta possui acesso somente para leitura.'}
          </p>
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
          >
            Não foi possível carregar os projetos. Verifique a conexão com o
            Supabase e as permissões de acesso.
          </div>
        ) : (
          <>
            <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-[#e7e2d8] bg-white p-6 shadow-sm">
                <p className="text-sm text-[#879087]">
                  {admin ? 'Total de projetos' : 'Projetos disponíveis'}
                </p>

                <p className="mt-3 text-3xl font-semibold text-[#244b3c]">
                  {totalProjects}
                </p>

                <p className="mt-2 text-xs text-[#92988f]">
                  {admin ? 'Projetos cadastrados' : 'Projetos publicados'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#e7e2d8] bg-white p-6 shadow-sm">
                <p className="text-sm text-[#879087]">Publicados</p>

                <p className="mt-3 text-3xl font-semibold text-[#38634d]">
                  {publishedProjects}
                </p>

                <p className="mt-2 text-xs text-[#92988f]">
                  Visíveis no portfólio
                </p>
              </div>

              {admin && (
                <div className="rounded-2xl border border-[#e7e2d8] bg-white p-6 shadow-sm">
                  <p className="text-sm text-[#879087]">Não publicados</p>

                  <p className="mt-3 text-3xl font-semibold text-[#9a8255]">
                    {draftProjects}
                  </p>

                  <p className="mt-2 text-xs text-[#92988f]">
                    Projetos ocultos
                  </p>
                </div>
              )}
            </section>

            <section className="mt-9 overflow-hidden rounded-2xl border border-[#e7e2d8] bg-white shadow-sm">
              <div className="flex flex-col gap-2 border-b border-[#eeeae2] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-[#244b3c]">
                    {admin ? 'Projetos cadastrados' : 'Projetos publicados'}
                  </h2>

                  <p className="mt-1 text-sm text-[#879087]">
                    {admin
                      ? 'Consulte e edite os conteúdos registrados no sistema.'
                      : 'Consulte os projetos publicados no portfólio. Esta conta não permite alterações.'}
                  </p>
                </div>

                <span className="text-xs text-[#92988f]">
                  {totalProjects} registro(s)
                </span>
              </div>

              {projects && projects.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px] text-left text-sm">
                    <thead className="bg-[#faf9f6] text-xs uppercase tracking-wide text-[#879087]">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Projeto</th>

                        <th className="px-6 py-4 font-semibold">
                          Identificador
                        </th>

                        <th className="px-6 py-4 font-semibold">Status</th>

                        <th className="px-6 py-4 text-right font-semibold">
                          Ações
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-[#eeeae2]">
                      {projects.map((project) => (
                        <tr
                          key={project.id}
                          className="transition hover:bg-[#faf9f6]"
                        >
                          <td className="px-6 py-4">
                            <p className="font-medium text-[#34483b]">
                              {project.title}
                            </p>

                            <p className="mt-1 max-w-sm truncate text-xs text-[#92988f]">
                              {project.description}
                            </p>
                          </td>

                          <td className="px-6 py-4 text-[#68756c]">
                            {project.slug}
                          </td>

                          <td className="px-6 py-4">
                            <span className="rounded-full bg-[#edf3ee] px-3 py-1 text-xs font-medium text-[#38634d]">
                              Publicado
                            </span>
                          </td>

                          <td className="px-6 py-4 text-right">
                            <Link
                              href={`/admin/projetos/${project.id}`}
                              className="inline-flex items-center rounded-lg bg-[#244b3c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#38634d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244b3c]"
                            >
                              {admin ? 'Editar' : 'Visualizar'}
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="px-6 py-10 text-center text-sm text-[#879087]">
                  Nenhum projeto publicado encontrado.
                </p>
              )}
            </section>
          </>
        )}

        <footer className="mt-10 border-t border-[#e7e2d8] pt-6 text-center text-xs text-[#92988f]">
          AW TECHNOLOGY · Painel administrativo demonstrativo
        </footer>
      </div>
    </main>
  )
}
