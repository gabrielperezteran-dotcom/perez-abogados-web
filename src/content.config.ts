// Contenido editorial: publicaciones jurídicas y casos. Cada entrada es un archivo .md en src/content/.
// Para publicar, basta con añadir un archivo nuevo con estos campos: el diseño se genera solo.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const areaId = z.enum(['penal', 'constitucional', 'administrativo', 'civil', 'corporativo', 'general']);
const source = z.object({ label: z.string(), url: z.url() });

const publicaciones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publicaciones' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),                 // slug del abogado en src/data/team.ts
    date: z.coerce.date(),              // fecha de publicación
    reviewed: z.coerce.date(),          // fecha de la última revisión jurídica
    area: areaId,                       // materia
    type: z.enum(['Análisis de reforma', 'Comentario de jurisprudencia', 'Procedimientos', 'Actualidad legislativa', 'Análisis constitucional', 'Derecho corporativo', 'Opinión jurídica']),
    summary: z.string(),
    norms: z.array(z.string()).default([]),   // normativa citada
    sources: z.array(source).default([]),     // fuentes oficiales con enlace
    draft: z.boolean().default(false),        // true = no se publica (solo se ve en revisión)
    demo: z.boolean().default(false),         // contenido ficticio: solo aparece en la versión demo
  }),
});

const experiencia = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiencia' }),
  schema: z.object({
    title: z.string(),
    area: areaId,
    kind: z.enum(['Litigio', 'Asesoramiento corporativo', 'Intervención profesional', 'Participación institucional']),
    year: z.string().optional(),
    context: z.string(),                // contexto del asunto, sin datos que identifiquen a las partes
    issue: z.string(),                  // problema jurídico
    action: z.string(),                 // actuación profesional
    norms: z.array(z.string()).default([]),
    result: z.string().optional(),      // solo si puede divulgarse legítimamente
    lawyers: z.array(z.string()).default([]),
    authorized: z.boolean().default(false), // el cliente ha autorizado su publicación anonimizada
    draft: z.boolean().default(false),
    demo: z.boolean().default(false),       // caso ficticio: solo aparece en la versión demo
  }),
});

export const collections = { publicaciones, experiencia };
