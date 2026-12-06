
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface ProjectEditorProps {
  project: {
    id: string
    title: string
    slug: string
    description: string | null
    cover_image: string | null
    video_url: string | null
    content: unknown
    published: boolean
  }
}

export function ProjectEditor({ project }: ProjectEditorProps) {
  const router = useRouter()

  const [title, setTitle] = useState(project.title)
  const [slug, setSlug] = useState(project.slug)
  const [description, setDescription] = useState(
    project.description ?? ''
  )
  const [coverImage, setCoverImage] = useState(
    project.cover_image ?? ''
  )
  const [videoUrl, setVideoUrl] = useState(
    project.video_url ?? ''
  )
  const [content, setContent] = useState(
    JSON.stringify(project.content ?? [], null, 2)
  )
  const [published, setPublished] = useState(project.published)

  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<
    'success' | 'error' | ''
  >('')

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    setMessage('')
    setMessageType('')

    let parsedContent: unknown

    try {
      parsedContent = JSON.parse(content)
    } catch {
      setMessage('O conteúdo precisa ser um JSON válido.')
      setMessageType('error')
      return
    }

    if (!Array.isArray(parsedContent)) {
      setMessage('O conteúdo precisa ser uma lista de blocos.')
      setMessageType('error')
      return
    }

    setSaving(true)

    try {
      const response = await fetch(
        `/api/admin/projetos/${project.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title,
            slug,
            description,
            cover_image: coverImage || null,
            video_url: videoUrl || null,
            content: parsedContent,
            published,
          }),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.error || 'Não foi possível salvar o projeto.'
        )
      }

      setMessage('Projeto atualizado com sucesso!')
      setMessageType('success')

      router.refresh()
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Ocorreu um erro ao salvar.'
      )
      setMessageType('error')
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#dedbd2] bg-white px-4 py-3 text-sm text-[#34483b] outline-none transition focus:border-[#38634d] focus:ring-2 focus:ring-[#38634d]/10'

  const labelClass =
    'text-sm font-semibold text-[#34483b]'

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <section className="rounded-2xl border border-[#e7e2d8] bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 border-b border-[#eeeae2] pb-5">
          <h2 className="text-xl font-semibold text-[#244b3c]">
            Informações do projeto
          </h2>
          <p className="mt-1 text-sm text-[#879087]">
            Edite os dados principais do projeto demonstrativo.
          </p>
        </div>

        <div className="grid gap-5">
          <div>
            <label htmlFor="title" className={labelClass}>
              Título
            </label>
            <input
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label htmlFor="slug" className={labelClass}>
              Identificador (slug)
            </label>
            <input
              id="slug"
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              className={inputClass}
              required
            />
            <p className="mt-1 text-xs text-[#92988f]">
              Usado no endereço da página do projeto.
            </p>
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>
              Descrição
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              rows={4}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#e7e2d8] bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 border-b border-[#eeeae2] pb-5">
          <h2 className="text-xl font-semibold text-[#244b3c]">
            Mídia do projeto
          </h2>
          <p className="mt-1 text-sm text-[#879087]">
            Informe os endereços das mídias utilizadas.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label htmlFor="coverImage" className={labelClass}>
              URL da imagem de capa
            </label>
            <input
              id="coverImage"
              type="url"
              value={coverImage}
              onChange={(event) =>
                setCoverImage(event.target.value)
              }
              className={inputClass}
              placeholder="https://exemplo.com/imagem.jpg"
            />
            {coverImage && (
              <a
                href={coverImage}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs font-medium text-[#38634d] underline"
              >
                Visualizar imagem
              </a>
            )}
          </div>

          <div>
            <label htmlFor="videoUrl" className={labelClass}>
              URL do vídeo
            </label>
            <input
              id="videoUrl"
              type="url"
              value={videoUrl}
              onChange={(event) =>
                setVideoUrl(event.target.value)
              }
              className={inputClass}
              placeholder="https://..."
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#e7e2d8] bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 border-b border-[#eeeae2] pb-5">
          <h2 className="text-xl font-semibold text-[#244b3c]">
            Conteúdo estruturado
          </h2>
          <p className="mt-1 text-sm leading-6 text-[#879087]">
            Edite os blocos em formato JSON. Preserve a estrutura
            Portable Text para manter a apresentação correta.
          </p>
        </div>

        <textarea
          id="content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={16}
          spellCheck={false}
          className="w-full rounded-xl border border-[#dedbd2] bg-[#faf9f6] p-4 font-mono text-xs leading-6 text-[#34483b] outline-none focus:border-[#38634d] focus:ring-2 focus:ring-[#38634d]/10"
        />

        <p className="mt-2 text-xs text-[#92988f]">
          O conteúdo só será atualizado se o JSON for válido e
          estiver organizado como uma lista.
        </p>
      </section>

      <section className="rounded-2xl border border-[#e7e2d8] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold text-[#244b3c]">
              Visibilidade do projeto
            </h2>
            <p className="mt-1 text-sm text-[#879087]">
              Controle se o projeto aparece no portfólio.
            </p>
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={published}
              onChange={(event) =>
                setPublished(event.target.checked)
              }
              className="h-5 w-5 accent-[#38634d]"
            />
            <span className="text-sm font-medium text-[#34483b]">
              Publicado
            </span>
          </label>
        </div>
      </section>

      {message && (
        <div
          role="status"
          className={`rounded-xl border p-4 text-sm ${
            messageType === 'success'
              ? 'border-green-200 bg-green-50 text-green-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          {message}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => router.push('/admin/dashboard')}
          className="rounded-xl border border-[#d8d5c9] px-6 py-3 text-sm font-semibold text-[#355343] transition hover:bg-[#f5f3ee]"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-[#244b3c] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#38634d] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? 'Salvando...' : 'Salvar alterações'}
        </button>
      </div>
    </form>
  )
}
