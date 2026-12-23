// @mostrar
interface Nodo {
  valor: number;
  siguiente: Nodo | null;
}

class Lista {
  private inicio: Nodo | null = null;

  agregarAlPrincipio(valor: number): void {
    this.inicio = { valor, siguiente: this.inicio };
  }

  posicion(valor: number): number {
    let i = 0;
    for (let nodo = this.inicio; nodo !== null; nodo = nodo.siguiente) {
      if (nodo.valor === valor) return i;
      i++;
    }
    return -1;
  }

  valores(): number[] {
    const vistos: number[] = [];
    for (let nodo = this.inicio; nodo !== null; nodo = nodo.siguiente) {
      vistos.push(nodo.valor);
    }
    return vistos;
  }
}
// @fin

const lista = new Lista();
for (const n of [9, 3, 7]) lista.agregarAlPrincipio(n);
console.log(lista.valores().join(' '));
console.log(lista.posicion(9), lista.posicion(4));

export {};
