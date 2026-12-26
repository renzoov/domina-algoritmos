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

function escribe(n: Nodo | null): string {
  return n ? `${n.valor} ${escribe(n.izq)} ${escribe(n.der)}` : '-'; // el hueco también se escribe
}

function lee(texto: string): Nodo | null {
  const piezas = texto.split(' ').values();
  const nodo = (): Nodo | null => {
    const x = piezas.next().value;
    return x === '-' ? null : new Nodo(Number(x), nodo(), nodo()); // primero la izquierda, después la derecha
  };
  return nodo();
}
// @fin

const texto = escribe(new Nodo(1, new Nodo(2), new Nodo(3, new Nodo(4), new Nodo(5))));
console.log(texto);
console.log(escribe(lee(texto)));

export {};
