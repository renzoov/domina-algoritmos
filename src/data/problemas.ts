// Banco de problemas. Los datos están en src/problemas/{faciles,medios,dificiles}.txt, una línea por problema:
//   ejercicio | patrón | título | nombre en inglés | tiempo | memoria | pista ~ pista | de la fuerza bruta a la mejor
// El enunciado y las pruebas son los del ejercicio (src/ejercicios); las soluciones, en src/problemas/soluciones.
export const PATRONES = {
  arreglos: 'Arreglos y textos', hash: 'Tablas hash', dos: 'Dos punteros', ventana: 'Ventana deslizante', prefijos: 'Sumas de prefijos', pila: 'Pilas', binaria: 'Búsqueda binaria',
  intervalos: 'Intervalos', listas: 'Listas enlazadas', arboles: 'Árboles y tries', monticulo: 'Montículos', grafos: 'Grafos', backtracking: 'Backtracking', dinamica: 'Programación dinámica', voraz: 'Voraces', bits: 'Bits y números',
} as const;
export type Patron = keyof typeof PATRONES;
export const DIFICULTADES = { facil: 'Fácil', medio: 'Medio', dificil: 'Difícil' } as const;
export type Dificultad = keyof typeof DIFICULTADES;
export interface Problema { id: string; dificultad: Dificultad; patron: Patron; titulo: string; ingles: string; tiempo: string; memoria: string; pistas: string[]; idea: string }

export function leeProblemas(texto: string, dificultad: Dificultad): Problema[] {
  return texto.replace(/\r/g, '').trim().split('\n').map((l) => {
    const [id, patron, titulo, ingles, tiempo, memoria, pistas, idea, ...sobra] = l.split('|').map((x) => x.trim());
    if (!idea || sobra.length || !(patron in PATRONES)) throw new Error(`Banco de problemas: línea «${l.slice(0, 60)}»`);
    return { id, dificultad, patron: patron as Patron, titulo, ingles, tiempo, memoria, pistas: pistas.split(' ~ '), idea };
  });
}
