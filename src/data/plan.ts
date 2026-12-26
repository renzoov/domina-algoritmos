// Los planes de estudio de la sección 87. Los números son secciones del temario; los minutos salen de las lecciones.
export interface Semana { titulo: string; secciones: number[]; practica: string }
export const PLANES: Record<'12' | '4', Semana[]> = {
  12: [
    { titulo: 'Contar pasos y arreglos', secciones: [4, 5, 11], practica: '8 fáciles de «Arreglos y textos»' },
    { titulo: 'Textos, pilas y tablas hash', secciones: [12, 14, 15, 16], practica: '8 de «Tablas hash» y «Pilas»' },
    { titulo: 'Recursión y listas', secciones: [9, 13, 61], practica: 'Las 6 de «Listas enlazadas»' },
    { titulo: 'Buscar y ordenar', secciones: [18, 20, 21], practica: 'Las 7 de «Búsqueda binaria»' },
    { titulo: 'Punteros, ventanas y prefijos', secciones: [56, 57, 58], practica: '10 de «Dos punteros», «Ventana» y «Prefijos»' },
    { titulo: 'Árboles', secciones: [24, 25, 62], practica: '10 de «Árboles y tries»' },
    { titulo: 'Montículos y tries', secciones: [27, 28, 64], practica: 'Las 8 de «Montículos»' },
    { titulo: 'Grafos', secciones: [33, 34, 35, 63], practica: '8 de «Grafos»' },
    { titulo: 'Caminos y orden', secciones: [31, 36, 37], practica: 'Otras 8 de «Grafos»' },
    { titulo: 'Probar y elegir', secciones: [44, 45, 60], practica: '12 de «Backtracking», «Voraces» e «Intervalos»' },
    { titulo: 'Programación dinámica', secciones: [46, 47, 65], practica: '10 de «Programación dinámica»' },
    { titulo: 'La entrevista', secciones: [66, 67, 86], practica: '5 difíciles y todos los repasos' },
  ],
  4: [
    { titulo: 'Arreglos, hash y punteros', secciones: [11, 16, 56, 57], practica: '14 fáciles, de esos patrones' },
    { titulo: 'Buscar, listas y pilas', secciones: [14, 18, 59, 61], practica: '14: la mitad fáciles y la mitad medios' },
    { titulo: 'Árboles y grafos', secciones: [27, 34, 35, 62], practica: '14 medios' },
    { titulo: 'Decidir y hablar', secciones: [45, 46, 65, 67], practica: '10 medios, 2 difíciles y los repasos' },
  ],
};
/** La semana en curso, desde 1; 0 si no ha empezado y total + 1 si ya acabó. Las fechas son AAAA-MM-DD */
export function semanaActual(empieza: string, hoy: string, total: number): number {
  const dias = Math.round((Date.parse(hoy) - Date.parse(empieza)) / 864e5);
  return dias < 0 ? 0 : Math.min(Math.floor(dias / 7) + 1, total + 1);
}
