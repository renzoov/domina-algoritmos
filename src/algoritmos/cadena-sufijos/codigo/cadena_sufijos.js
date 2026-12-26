// @mostrar
function arregloDeSufijos(t) {
  const menor = (a, b) => (t.slice(a) < t.slice(b) ? -1 : 1);
  return [...t].map((_, i) => i).sort(menor); // posiciones, ordenadas por su sufijo
}

function buscar(t, sufijos, patron) {
  const primero = (pasa) => { // búsqueda binaria: el primero que lo cumple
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
