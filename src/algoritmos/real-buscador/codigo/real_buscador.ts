// @mostrar
type Indice = Map<string, Map<number, number>>;

function construye(paginas: string[]): Indice { // de cada palabra, en qué páginas está y cuántas veces
  const indice: Indice = new Map();
  paginas.forEach((texto, p) => {
    for (const palabra of texto.split(' ')) {
      const donde = indice.get(palabra) ?? new Map<number, number>();
      donde.set(p, (donde.get(p) ?? 0) + 1);
      indice.set(palabra, donde);
    }
  });
  return indice;
}

function busca(indice: Indice, cuantas: number, consulta: string): number[] {
  const puntos = new Map<number, number>();
  for (const palabra of consulta.split(' ')) {
    const donde = indice.get(palabra) ?? new Map<number, number>();
    for (const [p, veces] of donde) { // las palabras raras valen más
      puntos.set(p, (puntos.get(p) ?? 0) + veces * Math.log(cuantas / donde.size));
    }
  }
  return [...puntos.keys()].sort((a, b) => puntos.get(b)! - puntos.get(a)! || a - b);
}
// @fin

const paginas = ['el gato duerme y el gato come', 'el gato y el perro', 'un gato negro', 'el perro come'];
console.log(busca(construye(paginas), paginas.length, 'gato negro').join(' '));

export {};
