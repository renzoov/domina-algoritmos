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

function caminos(raiz: Nodo | null, k: number): number {
  const vistas = new Map<number, number>([[0, 1]]); // sumas desde la raíz, solo de esta rama
  const baja = (n: Nodo | null, suma: number): number => {
    if (!n) return 0;
    suma += n.valor;
    let cuantos = vistas.get(suma - k) ?? 0; // caminos que acaban en n
    vistas.set(suma, (vistas.get(suma) ?? 0) + 1);
    cuantos += baja(n.izq, suma) + baja(n.der, suma);
    vistas.set(suma, vistas.get(suma)! - 1); // al salir, se borra la huella
    return cuantos;
  };
  return baja(raiz, 0);
}
// @fin

console.log(caminos(new Nodo(10, new Nodo(5, new Nodo(3, new Nodo(3), new Nodo(-2)), new Nodo(2, null, new Nodo(1))), new Nodo(-3, null, new Nodo(11))), 8));

export {};
