// @mostrar
class Nodo {
  hijos = new Map<string, Nodo>();
  pasan = 0; // cuántas palabras pasan por aquí
}

class Trie {
  raiz = new Nodo();

  insertar(palabra: string): void {
    let n = this.raiz;
    n.pasan++;
    for (const letra of palabra) {
      if (!n.hijos.has(letra)) n.hijos.set(letra, new Nodo());
      n = n.hijos.get(letra)!;
      n.pasan++;
    }
  }

  cuantas(prefijo: string): number {
    let n = this.raiz;
    for (const letra of prefijo) {
      const h = n.hijos.get(letra);
      if (!h) return 0;
      n = h;
    }
    return n.pasan; // no hace falta mirar más abajo
  }
}
// @fin

const t = new Trie();
t.insertar('casa');
t.insertar('caso');
t.insertar('cama');
t.insertar('sol');
console.log(t.cuantas('ca'));
console.log(t.cuantas('cas'));
console.log(t.cuantas('mi'));

export {};
