// Todos los gráficos por láminas de las secciones 12 a 17. Se prueban en pruebas/lineales.test.ts.
import type { Lamina } from './base.ts';
import { cadenas } from './cadenas.ts';
import { enlazadas } from './enlazadas.ts';
import { pilas } from './pilas.ts';
import { colas } from './colas.ts';
import { tablas } from './tablas.ts';

export interface Dibujo { nombre: string; etiqueta?: string; opciones?: string[]; hace: (opcion: string) => Lamina[] }
export const DIBUJOS: Record<string, Dibujo> = { ...cadenas, ...enlazadas, ...pilas, ...colas, ...tablas };
