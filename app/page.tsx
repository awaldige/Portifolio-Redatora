import Image from 'next/image'
import Link from 'next/link'
import { createSupabaseServerClient } from '@/lib/supabase/server'

export const metadata = {
  title: 'Portfólio de Copywriting | Escrita Estratégica',
  description:
    'Portfólio demonstrativo de copywriting, estratégia de conteúdo e comunicação digital.',
}

interface Project {
  id: string
  title: string
  slug: string
  description: string | null
  cover_image: string | null
}

async function getProjects(): Promise<Project[]> {
  const supabase = await createSupabaseServerClient()

  const { data, error } = await supabase
    .from('projects')
    .select('id, title, slug, description, cover_image')
    .eq('published', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erro ao carregar projetos:', error.code)
    throw new Error('Não foi possível carregar os projetos.')
  }

  return data ?? []
}

export default async function Home() {
  const projects = await getProjects()

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#252C27] antialiased selection:bg-[#DCC9A5] selection:text-[#252C27]">

      {/* Navegação */}
      <header className="relative z-10 border-b border-[#E8E3D9] bg-[#FAF8F4]/95">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link href="/" className="flex flex-col leading-tight">
            <span className="text-xl font-serif tracking-wide text-[#263A30]">
              Portfólio Criativo
            </span>
            <span className="text-[9px] uppercase tracking-[0.28em] text-[#9A8058] mt-1">
              Copywriting & Conteúdo
            </span>
          </Link>

          <nav className="hidden sm:flex items-center gap-8 text-sm text-[#5F665F]">
            <a href="#inicio" className="hover:text-[#9A8058] transition-colors">
              Início
            </a>
            <a href="#portfolio" className="hover:text-[#9A8058] transition-colors">
              Portfólio
            </a>
            <a href="#sobre" className="hover:text-[#9A8058] transition-colors">
              Sobre o projeto
            </a>
          </nav>

          <a
            href="#portfolio"
            className="text-xs font-semibold uppercase tracking-wider border border-[#34483B] text-[#34483B] px-4 py-3 rounded-sm hover:bg-[#34483B] hover:text-white transition-all"
          >
            Explorar projetos
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative overflow-hidden">
        <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[#EDE6D9] blur-3xl opacity-50" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-24 md:pt-32 md:pb-32">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">

            <div>
              <div className="inline-flex items-center gap-3 mb-8">
                <span className="w-8 h-px bg-[#AD9062]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#92764D]">
                  Escrita estratégica e criatividade
                </span>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[76px] leading-[1.08] tracking-tight text-[#263A30]">
                Palavras que
                <br />
                <span className="italic text-[#A17D4E]">comunicam.</span>
                <br />
                Ideias que
                <br />
                <span className="italic text-[#A17D4E]">conectam.</span>
              </h1>

              <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-[#697068]">
                Um espaço dedicado à escrita estratégica, ao desenvolvimento
                de conteúdo e à construção de experiências de comunicação
                para marcas e negócios.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-4 bg-[#304438] text-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#A17D4E] transition-colors"
                >
                  Conhecer projetos
                  <span aria-hidden="true">↗</span>
                </a>

                <span className="text-xs text-[#888B82]">
                  Conteúdo e projetos demonstrativos
                </span>
              </div>
            </div>

            {/* Painel editorial */}
            <div className="hidden lg:block">
              <div className="relative max-w-md ml-auto border border-[#E3DCCF] p-3">
                <div className="bg-[#304438] min-h-[410px] p-10 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#D6C19C]">
                      A essência da comunicação
                    </span>
                    <div className="w-12 h-px bg-[#B79A6A] mt-6" />
                  </div>

                  <div>
                    <p className="font-serif text-4xl leading-tight text-[#F8F4EB]">
                      Estratégia
                      <br />
                      <span className="italic text-[#D6C19C]">em cada palavra.</span>
                    </p>
                    <p className="mt-6 text-sm leading-relaxed text-[#D0D5CD] max-w-xs">
                      Pesquisa, planejamento e criatividade aplicados à
                      construção de mensagens relevantes.
                    </p>
                  </div>

                  <div className="flex justify-between items-end border-t border-white/20 pt-5">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-[#D6C19C]">
                      Copywriting · Conteúdo · Estratégia
                    </span>
                    <span className="font-serif text-3xl italic text-[#D6C19C]">
                      01
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Faixa de especialidades */}
      <section className="border-y border-[#E8E3D9] bg-[#F3F0E9]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-7 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            'Copywriting',
            'Marketing de conteúdo',
            'Redação SEO',
            'Comunicação digital',
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A17D4E]" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.13em] font-medium text-[#5E685F]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Portfólio */}
      <section id="portfolio" className="max-w-7xl mx-auto px-6 lg:px-10 py-24 md:py-32">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#AD9062]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#92764D]">
                Seleção de trabalhos
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl text-[#263A30]">
              Projetos em destaque
            </h2>

            <p className="mt-4 text-sm md:text-base text-[#777D74] max-w-xl leading-relaxed">
              Estudos de comunicação, conteúdo e estratégia desenvolvidos
              para demonstrar diferentes possibilidades de aplicação do copywriting.
            </p>
          </div>

          <span className="text-xs text-[#8B8C83] uppercase tracking-widest">
            {projects.length.toString().padStart(2, '0')} projetos
          </span>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-[#DCD5C8] bg-white">
            <p className="font-serif text-2xl text-[#304438]">
              Novos projetos em preparação
            </p>
            <p className="mt-3 text-sm text-[#85877F]">
              Em breve, novos estudos serão apresentados aqui.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {projects.map((project, index) => (
              <Link
                key={project.id}
                href={`/projetos/${project.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E4DA]">
                  {project.cover_image ? (
                  <Image
                  src={project.cover_image}
                  alt={`Capa do projeto demonstrativo: ${project.title}`}
                  fill
                 sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                 className="object-cover transition-transform duration-700 group-hover:scale-105"
                 />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#304438]">
                      <span className="font-serif text-3xl italic text-[#D6C19C]">
                        Projeto {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-[#263A30]/0 group-hover:bg-[#263A30]/20 transition-colors duration-500" />

                  <span className="absolute top-4 left-4 bg-[#FAF8F4] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#536052]">
                    Projeto demonstrativo
                  </span>

                  <span className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-[#FAF8F4] text-[#304438] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    ↗
                  </span>
                </div>

                <div className="pt-5">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#A17D4E] font-semibold">
                      Estudo de comunicação
                    </span>
                    <span className="text-[10px] text-[#9A9A90]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl leading-snug text-[#29392F] group-hover:text-[#A17D4E] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#777D74] leading-relaxed line-clamp-2">
                    {project.description?.trim() ||
                      'Estudo conceitual desenvolvido para demonstrar estratégias de conteúdo, linguagem e comunicação digital.'}
                  </p>

                  <div className="mt-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#536052]">
                    Explorar projeto
                    <span className="w-7 h-px bg-[#A17D4E] group-hover:w-12 transition-all duration-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Sobre o portfólio */}
      <section id="sobre" className="bg-[#304438] text-[#F8F4EB]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-24 grid md:grid-cols-[0.8fr_1.2fr] gap-12 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D6C19C]">
              Sobre este espaço
            </span>
            <h2 className="font-serif text-4xl md:text-5xl mt-5 leading-tight">
              Criatividade com
              <span className="italic text-[#D6C19C]"> intenção.</span>
            </h2>
          </div>

          <div>
            <p className="text-sm md:text-base text-[#D5D9D1] leading-relaxed">
              Este portfólio reúne projetos conceituais criados para
              demonstrar técnicas de redação, planejamento de conteúdo,
              estruturação de mensagens e comunicação estratégica.
              Cada trabalho representa um exercício prático de criação,
              não um resultado comercial atribuído a um cliente real.
            </p>

            <a
              href="#portfolio"
              className="inline-flex items-center gap-4 mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6C19C] hover:text-white transition-colors"
            >
              Ver projetos
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="bg-[#202D26] text-[#B9C0B7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-9 flex flex-col sm:flex-row justify-between items-center gap-5">
          <Link href="/" className="font-serif text-lg text-[#F8F4EB]">
            Portfólio Criativo
          </Link>

                  <div className="text-center">
            <p className="text-[10px] tracking-wide">
              © {new Date().getFullYear()} · Portfólio demonstrativo de copywriting.
            </p>
            <p className="mt-2 text-[10px] font-semibold tracking-[0.2em] text-[#D6C19C]">
              DESENVOLVIDO POR AW TECHNOLOGY
            </p>
          </div>

          <a
            href="#inicio"
            className="text-[10px] uppercase tracking-[0.18em] hover:text-[#D6C19C] transition-colors"
          >
            Voltar ao topo ↑
          </a>
        </div>
      </footer>

    </main>
  )
}
