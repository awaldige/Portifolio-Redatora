
import { NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { isAdmin } from '@/lib/supabase/admin'

interface RouteContext {
  params: Promise<{ id: string }>
}

export async function PUT(request: Request, context: RouteContext) {
  const admin = await isAdmin()

  if (!admin) {
    return NextResponse.json(
      { error: 'Acesso não autorizado.' },
      { status: 401 }
    )
  }

  try {
    const { id } = await context.params
    const body = await request.json()

    const {
      title,
      slug,
      description,
      cover_image,
      video_url,
      content,
      published,
    } = body

    if (
      typeof title !== 'string' ||
      !title.trim() ||
      typeof slug !== 'string' ||
      !slug.trim()
    ) {
      return NextResponse.json(
        { error: 'Título e identificador são obrigatórios.' },
        { status: 400 }
      )
    }

    if (
      typeof description !== 'string' ||
      (cover_image !== null && typeof cover_image !== 'string') ||
      (video_url !== null && typeof video_url !== 'string') ||
      !Array.isArray(content) ||
      typeof published !== 'boolean'
    ) {
      return NextResponse.json(
        { error: 'Os dados enviados são inválidos.' },
        { status: 400 }
      )
    }

    const supabase = await createSupabaseServerClient()

    const { data, error } = await supabase
      .from('projects')
      .update({
        title: title.trim(),
        slug: slug.trim(),
        description: description.trim(),
        cover_image: cover_image?.trim() || null,
        video_url: video_url?.trim() || null,
        content,
        published,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select('id')
      .maybeSingle()

    if (error) {
      console.error('Erro ao atualizar projeto:', error.code)

      return NextResponse.json(
        { error: 'Não foi possível atualizar o projeto.' },
        { status: 500 }
      )
    }

    if (!data) {
      return NextResponse.json(
        { error: 'Projeto não encontrado ou atualização não permitida.' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Projeto atualizado com sucesso.',
    })
  } catch {
    return NextResponse.json(
      { error: 'Não foi possível processar a solicitação.' },
      { status: 400 }
    )
  }
}
