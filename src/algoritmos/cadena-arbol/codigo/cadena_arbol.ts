// @mostrar
interface Nodo { hijos: Map<string, Nodo>; veces: number } // veces: cuántos sufijos pasan por aquí
const nuevoNodo = (): Nodo => ({ hijos: new Map(), veces: 0 });

function trieDeSufijos(t: string): { raiz: Nodo; distintos: number } {
  const raiz = nuevoNodo();
  let distintos = 0;
  for (let i = 0; i < t.length; i++) { // cada sufijo, como una palabra
    let n = raiz;
    for (const c of t.slice(i)) {
      if (!n.hijos.has(c)) {
        n.hijos.set(c, nuevoNodo());
        distintos++; // un trozo que no había salido
      }
      n = n.hijos.get(c)!;
      n.veces++;
    }
  }
  return { raiz, distintos };
}

function cuantasVeces(raiz: Nodo, patron: string): number {
  let n: Nodo | undefined = raiz;
  for (const c of patron) {
    n = n.hijos.get(c);
    if (!n) return 0;
  }
  return n.veces;
}
// @fin

const { raiz, distintos } = trieDeSufijos('banana');
console.log(cuantasVeces(raiz, 'ana'));
console.log(cuantasVeces(raiz, 'nab'));
console.log(distintos);

export {};
