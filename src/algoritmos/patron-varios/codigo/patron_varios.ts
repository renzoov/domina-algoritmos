// @mostrar
interface Nodo { hijos: Map<string, Nodo>; atras: Nodo | null; acaban: string[] }

function buscar(texto: string, palabras: string[]): string[] {
  const nodo = (): Nodo => ({ hijos: new Map(), atras: null, acaban: [] }), raiz = nodo();
  for (const p of palabras) { // 1. un trie con todas
    let n = raiz;
    for (const c of p) {
      if (!n.hijos.has(c)) n.hijos.set(c, nodo());
      n = n.hijos.get(c)!;
    }
    n.acaban.push(p);
  }
  const sigue = (n: Nodo | null, c: string): Nodo => { // no sigue: al final más largo que sirva
    while (n && !n.hijos.has(c)) n = n.atras;
    return n ? n.hijos.get(c)! : raiz;
  };
  const cola = [raiz]; // 2. los enlaces, por niveles
  for (const n of cola) { // la cola crece mientras se recorre
    for (const [c, h] of n.hijos) {
      h.atras = sigue(n.atras, c);
      h.acaban.push(...h.atras.acaban); // también acaban las de su enlace
      cola.push(h);
    }
  }
  const sale: string[] = [];
  let n = raiz;
  [...texto].forEach((c, i) => { // 3. una sola pasada por el texto
    n = sigue(n, c);
    for (const p of n.acaban) sale.push(`${p} en ${i - p.length + 1}`);
  });
  return sale;
}
// @fin

console.log(buscar('celar', ['el', 'la', 'cela', 'lar']).join('\n'));

export {};
