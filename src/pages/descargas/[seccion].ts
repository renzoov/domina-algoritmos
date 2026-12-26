// /descargas/seccion-<n>.zip: el código de los algoritmos de una sección.
import type { APIRoute } from 'astro';
import { RUTAS, escritas } from '../../data/temario';
import { algoritmos, paraZip } from '../../lib/seccion';
import { zip } from '../../lib/zip';
export const getStaticPaths = async () => { const e = await escritas(); return RUTAS.flatMap((r) => r.secciones).filter((s) => algoritmos(e, s.n).length).map((s) => ({ params: { seccion: `seccion-${s.n}.zip` }, props: { n: s.n } })); };
export const GET: APIRoute<{ n: number }> = async ({ props: { n } }) => new Response(zip(paraZip(await escritas(), n).map(([f, t]) => [`seccion-${n}/${f}`, t])), { headers: { 'Content-Type': 'application/zip' } });
