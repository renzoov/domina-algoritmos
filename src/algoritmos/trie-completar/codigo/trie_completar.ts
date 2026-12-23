// @mostrar
class Nodo {
  hijos = new Map<string, Nodo>();
  fin = false;
}

class Trie {
  raiz = new Nodo();

  constructor(palabras: string[]) {
    for (const palabra of palabras) {
      let n = this.raiz;
      for (const letra of palabra) {
        if (!n.hijos.has(letra)) n.hijos.set(letra, new Nodo());
        n = n.hijos.get(letra)!;
      }
      n.fin = true;
    }
  }

  completar(prefijo: string, limite: number): string[] {
    let n = this.raiz;
    for (const letra of prefijo) { // 1. bajar hasta el prefijo
      const h = n.hijos.get(letra);
      if (!h) return [];
      n = h;
    }
    const sale: string[] = [];
    function recorre(n: Nodo, palabra: string): void { // 2. recorrer lo que cuelga
      if (sale.length === limite) return;
      if (n.fin) sale.push(palabra);
      for (const letra of [...n.hijos.keys()].sort()) recorre(n.hijos.get(letra)!, palabra + letra);
    }
    recorre(n, prefijo);
    return sale;
  }
}
// @fin

const t = new Trie(['sol', 'caso', 'cama', 'casa']);
console.log(t.completar('ca', 2).join(' '));

export {};
