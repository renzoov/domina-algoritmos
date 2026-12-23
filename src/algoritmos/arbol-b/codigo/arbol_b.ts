// @mostrar
class Nodo {
  claves: number[];
  hijos: Nodo[]; // vacía si es una hoja
  constructor(claves: number[], hijos: Nodo[]) {
    this.claves = claves;
    this.hijos = hijos;
  }
}

// La primera posición con una clave mayor o igual que x
function posicion(claves: number[], x: number): number {
  let i = 0;
  while (i < claves.length && claves[i] < x) i++;
  return i;
}

class ArbolB {
  maximo: number;
  raiz = new Nodo([], []);
  constructor(maximo: number) {
    this.maximo = maximo;
  }

  insertarTodos(xs: number[]): void {
    for (const x of xs) {
      const sube = this.mete(this.raiz, x);
      if (sube) this.raiz = new Nodo([sube.clave], [this.raiz, sube.der]); // un nivel más
    }
  }

  mete(n: Nodo, x: number): { clave: number; der: Nodo } | null {
    const i = posicion(n.claves, x);
    if (n.claves[i] === x) return null; // ya estaba
    if (n.hijos.length === 0) n.claves.splice(i, 0, x);
    else {
      const sube = this.mete(n.hijos[i], x);
      if (sube) { // un hijo se ha dividido
        n.claves.splice(i, 0, sube.clave);
        n.hijos.splice(i + 1, 0, sube.der);
      }
    }
    if (n.claves.length <= this.maximo) return null;
    const m = n.claves.length >> 1, clave = n.claves[m]; // dividir: sube la del medio
    const der = new Nodo(n.claves.slice(m + 1), n.hijos.slice(m + 1));
    n.claves = n.claves.slice(0, m);
    n.hijos = n.hijos.slice(0, m + 1);
    return { clave, der };
  }

  esta(x: number): boolean {
    for (let n = this.raiz; ; ) {
      const i = posicion(n.claves, x);
      if (n.claves[i] === x) return true;
      if (n.hijos.length === 0) return false;
      n = n.hijos[i];
    }
  }

  niveles(): number {
    let c = 1;
    for (let n = this.raiz; n.hijos.length > 0; n = n.hijos[0]) c++;
    return c;
  }
}
// @fin

const a = new ArbolB(3);
a.insertarTodos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
console.log(a.niveles());
console.log(a.esta(7) ? 'si' : 'no');
console.log(a.esta(11) ? 'si' : 'no');

export {};
