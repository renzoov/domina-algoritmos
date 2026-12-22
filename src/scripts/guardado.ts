// Lo que la web recuerda en este navegador: las lecciones estudiadas y el lenguaje elegido.
import { LENGUAJES, type Lenguaje } from '../data/lenguajes';

const PROGRESO = 'domina-algoritmos-progreso';
const LENGUAJE = 'domina-algoritmos-lenguaje';
export const AL_AVANZAR = 'domina:progreso';
export const AL_CAMBIAR_LENGUAJE = 'domina:lenguaje';

const guarda = (clave: string, valor: string) => { try { localStorage.setItem(clave, valor); } catch { /* sin almacenamiento: no se recuerda */ } };

export function leerProgreso(): Set<string> {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(PROGRESO) ?? '[]');
    return new Set(Array.isArray(ids) ? ids.filter((x): x is string => typeof x === 'string') : []);
  } catch { return new Set(); }
}
export function marcar(id: string, estudiada: boolean) {
  const p = leerProgreso();
  if (estudiada) p.add(id); else p.delete(id);
  guarda(PROGRESO, JSON.stringify([...p]));
  document.dispatchEvent(new CustomEvent(AL_AVANZAR));
}

export const lenguajeActual = () => document.documentElement.dataset.lenguaje as Lenguaje;
export function elegirLenguaje(l: string) {
  if (!LENGUAJES.some((x) => x.id === l)) return;
  document.documentElement.dataset.lenguaje = l;
  document.documentElement.dataset.elegido = '';
  guarda(LENGUAJE, l);
  document.dispatchEvent(new CustomEvent(AL_CAMBIAR_LENGUAJE));
}
