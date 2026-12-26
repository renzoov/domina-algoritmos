// @mostrar
class Nodo {
  valor: number;
  izq: Nodo | null;
  der: Nodo | null;
  constructor(valor: number, izq: Nodo | null = null, der: Nodo | null = null) {
    this.valor = valor;
    this.izq = izq;
    this.der = der;
  }
}

function construye(pre: number[], ino: number[]): Nodo | null {
  const donde = new Map(ino.map((v, i) => [v, i])); // dónde está cada uno en el inorden
  let k = 0;
  const tramo = (desde: number, hasta: number): Nodo | null => { // entre desde y hasta, sin contarlo
    if (desde === hasta) return null;
    const v = pre[k++]; // la siguiente del preorden es la raíz
    const corte = donde.get(v)!;
    return new Nodo(v, tramo(desde, corte), tramo(corte + 1, hasta));
  };
  return tramo(0, ino.length);
}

const postorden = (n: Nodo | null): number[] => (n ? [...postorden(n.izq), ...postorden(n.der), n.valor] : []);
// @fin

console.log(postorden(construye([3, 9, 1, 2, 7], [1, 9, 2, 3, 7])).join(' '));

export {};
