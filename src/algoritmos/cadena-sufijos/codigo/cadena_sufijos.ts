// @mostrar
function arregloDeSufijos(t: string): number[] {
  const menor = (a: number, b: number) => (t.slice(a) < t.slice(b) ? -1 : 1);
  return [...t].map((_, i) => i).sort(menor); // posiciones, ordenadas por su sufijo
}

function buscar(t: string, sufijos: number[], patron: string): number[] {
  const primero = (pasa: (s: string) => boolean): number => { // búsqueda binaria: el primero que lo cumple
    let izq = 0, der = sufijos.length;
    while (izq < der) {
      const m = Math.floor((izq + der) / 2);
      if (pasa(t.slice(sufijos[m], sufijos[m] + patron.length))) der = m;
      else izq = m + 1;
    }
    return izq;
  };
  const desde = primero((s) => s >= patron), hasta = primero((s) => s > patron);
  return sufijos.slice(desde, hasta).sort((a, b) => a - b); // los que empiezan por el patrón están juntos
}
// @fin

const t = 'banana', s = arregloDeSufijos(t);
console.log(s.join(' '));
console.log(buscar(t, s, 'ana').join(' '));

export {};
