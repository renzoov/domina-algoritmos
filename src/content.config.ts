import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Una lección por archivo: src/content/lecciones/<ruta>/<seccion>/<leccion>.mdx. El título sale del temario.
// El reto de una sección es el archivo reto.mdx de su carpeta, y lleva su propio título.
const lecciones = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lecciones' }),
  schema: z.object({
    titulo: z.string().optional(),
    minutos: z.number(),
    resumen: z.string(),
    /** Franja bajo el título. Solo con datos comprobados y su fuente */
    origen: z.object({ anio: z.string(), quien: z.string(), nota: z.string(), fuente: z.object({ titulo: z.string(), url: z.url() }) }).optional(),
    preguntas: z.array(z.object({
      pregunta: z.string(),
      opciones: z.array(z.object({ texto: z.string(), bien: z.boolean().optional() })).min(2),
      explica: z.string(),
    }).refine((p) => p.opciones.filter((o) => o.bien).length === 1, { message: 'Cada pregunta necesita exactamente una opción con bien: true' })).min(3),
  }),
});
export const collections = { lecciones };
