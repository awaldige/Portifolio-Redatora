// sanity/schemaTypes/project.ts
import { defineField, defineType } from 'sanity';

export const projectType = defineType({
  name: 'project',
  title: 'Meus Projetos',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título do Projeto',
      type: 'string',
      validation: (Rule) => Rule.required().error('O título é obrigatório.'),
    }),
    defineField({
      name: 'slug',
      title: 'Link Único (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('O link único (slug) é obrigatório.'),
    }),
    defineField({
      name: 'mainImage',
      title: 'Imagem de Capa (Miniatura)',
      type: 'image',
      options: {
        hotspot: true, // Permite que ela ajuste o foco da imagem no painel
      },
      validation: (Rule) => Rule.required().error('A imagem de capa é obrigatória.'),
    }),
    defineField({
      name: 'body',
      title: 'Texto do Detalhamento',
      type: 'array',
      of: [{ type: 'block' }], // Rich Text para ela formatar títulos internos, negritos e links
      validation: (Rule) => Rule.required().error('O texto do detalhamento é obrigatório.'),
    }),  
defineField({
  name: 'videoUrl',
  title: 'Link do Vídeo (YouTube ou Vimeo)',
  type: 'url',
  description: 'Cole o link se o vídeo estiver no YouTube ou Vimeo.',
}),
defineField({
  name: 'videoFile',
  title: 'Ou Upload de Vídeo Próprio (MP4)',
  type: 'file',
  options: {
    accept: 'video/mp4,video/quicktime,video/webm', // Aceita MP4, MOV e WebM
  },
  description: 'Faça o upload do arquivo de vídeo direto do computador se não estiver no YouTube.',
}),
    defineField({
      name: 'gallery',
      title: 'Galeria de Fotos Extra (Opcional)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
  ],
});