import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Проект: папка src/content/projects/<slug>/ с index.md и картинками рядом. */
const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      type: z.string(), // подпись вида работы: «Бот и веб-панель»
      kind: z.enum(['bot', 'web', 'data', 'iot', 'audio']), // для фильтра
      year: z.number(),
      order: z.number(),
      summary: z.string().max(220),
      client: z.string(), // обезличенный заказчик
      status: z.enum(['Разработка завершена, ожидает запуска', 'Бета', 'Внедрено', 'Использована на мероприятии']).optional(),
      repo: z.string().url().optional(),
      stack: z.array(z.string()),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      cover: image(),
      gallery: z.array(
        z.object({
          src: image(),
          alt: z.string(),
          frame: z.enum(['desktop', 'chat', 'mobile']),
          video: z.string().optional(), // ролик в public/media: src служит постером
          caption: z.string().optional(),
        }),
      ),
      draft: z.boolean().default(false),
    }),
});

/** Достижения и публикации. */
const achievements = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/achievements' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    list: z.enum(['award', 'paper']),
    order: z.number().default(0),
  }),
});

export const collections = { projects, achievements };
