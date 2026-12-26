// Repaso espaciado de problemas y tarjetas, guardado en este navegador.
import { INTERVALOS } from '../graficos/empezar.ts';

const CLAVE = 'domina-algoritmos-repaso';
export const AL_REPASAR = 'domina:repaso';
/** n: aciertos seguidos. toca: el día del próximo repaso, AAAA-MM-DD */
export interface Repaso { n: number; toca: string }
export const DOMINADO = INTERVALOS.length;

const dos = (n: number) => String(n).padStart(2, '0');
export const dia = (d: Date) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
/** Si sale bien, el siguiente repaso queda más lejos; si no, se empieza otra vez desde mañana */
export function siguiente(antes: Repaso | undefined, bien: boolean, hoy: Date): Repaso {
  const n = bien ? Math.min((antes?.n ?? 0) + 1, DOMINADO) : 0, espera = INTERVALOS[Math.max(n - 1, 0)];
  return { n, toca: dia(new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + espera)) };
}

export function leerRepasos(): Record<string, Repaso> {
  try {
    const x: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? '{}');
    return x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).filter(([, r]) => r && typeof r.n === 'number' && typeof r.toca === 'string')) as Record<string, Repaso> : {};
  } catch { return {}; }
}
export function repasa(id: string, bien: boolean): Repaso {
  const todos = leerRepasos(), r = siguiente(todos[id], bien, new Date());
  todos[id] = r;
  try { localStorage.setItem(CLAVE, JSON.stringify(todos)); } catch { /* sin almacenamiento: no se recuerda */ }
  document.dispatchEvent(new CustomEvent(AL_REPASAR));
  return r;
}
export const toca = (r: Repaso | undefined) => !!r && r.toca <= dia(new Date());
/** «mañana», «dentro de 7 días» */
export function cuando(r: Repaso): string {
  const [a, m, d] = r.toca.split('-').map(Number), hoy = new Date(), n = Math.round((new Date(a, m - 1, d).getTime() - new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()).getTime()) / 864e5);
  return n <= 0 ? 'hoy' : n === 1 ? 'mañana' : `dentro de ${n} días`;
}
