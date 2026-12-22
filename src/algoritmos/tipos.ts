// Lo que comparten todos los algoritmos del visualizador.

/** Estado de una celda. Cada uno tiene un color y una forma fijos en toda la web (src/styles/global.css) */
export type EstadoCelda = 'normal' | 'actual' | 'descartado' | 'encontrado';

export interface Paso<M extends string = string> {
  /** Marca «@paso» de la línea de código que se está ejecutando */
  marca: M;
  frase: string;
  celdas: EstadoCelda[];
  /** Nombre del puntero → posición */
  punteros: Record<string, number>;
  variables: Record<string, number | null>;
  contadores: Record<string, number | string>;
}

export interface Campo { nombre: string; etiqueta: string; valor: string; corto?: boolean }
export interface Caso { nombre: string; campos: Record<string, string> }

/** Lo que exporta el motor.ts de cada algoritmo que se dibuja como un arreglo */
export interface Motor<D = unknown> {
  MARCAS: readonly string[];
  CAMPOS: Campo[];
  CASOS: Caso[];
  pasos(datos: D): Iterable<Paso>;
  valores(datos: D): number[];
  alAzar(): Record<string, string>;
  leerDatos(campos: Record<string, string>): { datos: D; aviso: string };
}
