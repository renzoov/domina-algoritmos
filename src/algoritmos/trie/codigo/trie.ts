// @mostrar
class Nodo {
  hijos = new Map<string, Nodo>(); // letra -> nodo
  fin = false; // ¿termina aquí una palabra?
}

class Trie {
  raiz = new Nodo();

  insertar(palabra: string): void {
    let n = this.raiz;
    for (const letra of palabra) {
      if (!n.hijos.has(letra)) n.hijos.set(letra, new Nodo());
      n = n.hijos.get(letra)!;
    }
    n.fin = true;
  }

  esta(palabra: string): boolean {
    let n = this.raiz;
    for (const letra of palabra) {
      const h = n.hijos.get(letra);
      if (!h) return false; // no sigue ningún camino
      n = h;
    }
    return n.fin; // ¿palabra o solo prefijo?
  }
}
// @fin

const t = new Trie();
t.insertar('casa');
t.insertar('caso');
t.insertar('sol');
console.log(t.esta('caso') ? 'si' : 'no');
console.log(t.esta('cas') ? 'si' : 'no');
console.log(t.esta('sola') ? 'si' : 'no');

export {};
