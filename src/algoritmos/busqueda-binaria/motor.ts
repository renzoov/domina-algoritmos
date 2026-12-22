// Búsqueda binaria: genera los pasos que muestra el visualizador. Sin DOM ni animación, para poder probarlo.
import type { Campo, Caso, EstadoCelda, Paso } from '../tipos.ts';

/** Marcas «@paso» que debe llevar el código de cada lenguaje */
export const MARCAS = ['inicio', 'medio', 'comparar', 'encontrado', 'subir', 'bajar', 'noesta'] as const;
export type Marca = (typeof MARCAS)[number];

export interface Datos { lista: number[]; objetivo: number }

export const EJEMPLO: Datos = { lista: [3, 8, 12, 17, 21, 26, 34, 41, 47, 55, 62, 70], objetivo: 47 };
export const MAXIMO = 16;

/** Lo que el alumno puede cambiar en el visualizador */
export const CAMPOS: Campo[] = [
  { nombre: 'lista', etiqueta: 'Tu lista', valor: EJEMPLO.lista.join(', ') },
  { nombre: 'objetivo', etiqueta: 'Buscar', valor: String(EJEMPLO.objetivo), corto: true },
];
export const CASOS: Caso[] = [
  { nombre: 'Está, a la primera', campos: { lista: '3, 8, 12, 17, 21, 26, 34, 41, 47, 55, 62, 70', objetivo: '26' } },
  { nombre: 'Está, en un extremo', campos: { lista: '3, 8, 12, 17, 21, 26, 34, 41, 47, 55, 62, 70', objetivo: '70' } },
  { nombre: 'No está', campos: { lista: '3, 8, 12, 17, 21, 26, 34, 41, 47, 55, 62, 70', objetivo: '40' } },
  { nombre: 'Un solo elemento', campos: { lista: '5', objetivo: '5' } },
];
export const valores = (d: Datos) => d.lista;

export function* pasos({ lista, objetivo }: Datos): Generator<Paso<Marca>> {
  let izquierda = 0;
  let derecha = lista.length - 1;
  let mirados = 0;

  const paso = (marca: Marca, frase: string, medio: number | null = null): Paso<Marca> => {
    const celdas = lista.map((_, i): EstadoCelda =>
      marca === 'encontrado' && i === medio ? 'encontrado'
      : i < izquierda || i > derecha ? 'descartado'
      : i === medio ? 'actual' : 'normal');
    return {
      marca, frase, celdas,
      punteros: izquierda <= derecha
        ? { izq: izquierda, der: derecha, ...(medio === null || medio < izquierda || medio > derecha ? {} : { medio }) }
        : {},
      variables: { izquierda, derecha, medio },
      contadores: { 'Elementos mirados': mirados, 'Memoria extra': '3 variables' },
    };
  };

  yield paso('inicio', lista.length
    ? `Buscamos ${objetivo}. Puede estar en cualquiera de las ${lista.length} posiciones.`
    : `Buscamos ${objetivo}, pero la lista está vacía.`);

  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2);
    const valor = lista[medio];
    yield paso('medio', izquierda === derecha
      ? `Solo queda la posición ${medio}.`
      : `El medio entre ${izquierda} y ${derecha} es la posición ${medio}.`, medio);

    mirados++;
    yield paso('comparar', `¿${valor} es igual a ${objetivo}? ${valor === objetivo ? 'Sí.' : 'No.'}`, medio);

    if (valor === objetivo) {
      yield paso('encontrado', `Encontrado en la posición ${medio}: miramos ${mirados} de ${lista.length} elementos.`, medio);
      return;
    }
    if (valor < objetivo) {
      izquierda = medio + 1;
      yield paso('subir', `${valor} es menor que ${objetivo}: descartamos ${valor} y todo lo que está a su izquierda.`, medio);
    } else {
      derecha = medio - 1;
      yield paso('bajar', `${valor} es mayor que ${objetivo}: descartamos ${valor} y todo lo que está a su derecha.`, medio);
    }
  }
  yield paso('noesta', `No queda nada por mirar: ${objetivo} no está en la lista.`);
}

/** El resultado que debe dar el código en los 9 lenguajes */
export function resultado(datos: Datos): number {
  let ultimo: Paso<Marca> | undefined;
  for (const p of pasos(datos)) ultimo = p;
  return ultimo?.marca === 'encontrado' ? (ultimo.variables.medio as number) : -1;
}

/** Lista ordenada al azar; dos de cada tres veces el número buscado está en ella */
export function alAzar(cuantos = 12): Record<string, string> {
  const s = new Set<number>();
  while (s.size < cuantos) s.add(1 + Math.floor(Math.random() * 98));
  const lista = [...s].sort((a, b) => a - b);
  const objetivo = Math.random() < 2 / 3 ? lista[Math.floor(Math.random() * cuantos)] : 1 + Math.floor(Math.random() * 98);
  return { lista: lista.join(', '), objetivo: String(objetivo) };
}

/** Lee lo que escribe el alumno. Ordena la lista si hace falta y avisa; lanza un error con un mensaje claro. */
export function leerDatos(campos: Record<string, string>): { datos: Datos; aviso: string } {
  const partes = campos.lista.split(/[\s,;]+/).filter(Boolean);
  const numeros = partes.map(Number);
  const objetivo = Number(campos.objetivo);
  if (!partes.length || partes.length > MAXIMO) throw new Error(`Escribe de 1 a ${MAXIMO} números.`);
  if (!campos.objetivo.trim()) throw new Error('Escribe el número que quieres buscar.');
  if ([...numeros, objetivo].some((v) => !Number.isInteger(v) || Math.abs(v) > 999)) throw new Error('Usa solo números enteros, de -999 a 999.');
  const lista = [...numeros].sort((a, b) => a - b);
  const cambio = lista.some((v, i) => v !== numeros[i]);
  return { datos: { lista, objetivo }, aviso: cambio ? 'Ordenamos tu lista, porque la búsqueda binaria lo necesita.' : '' };
}
