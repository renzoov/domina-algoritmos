// @mostrar
class Nodo {
  hijos = new Map();
  fin = false;
}

class Trie {
  raiz = new Nodo();

  constructor(palabras) {
    for (const palabra of palabras) {
      let n = this.raiz;
      for (const letra of palabra) {
        if (!n.hijos.has(letra)) n.hijos.set(letra, new Nodo());
        n = n.hijos.get(letra);
      }
      n.fin = true;
    }
  }

  borrar(palabra) {
    function quita(n, i) { // ¿ya no hace falta este nodo?
      if (i === palabra.length) n.fin = false;
      else {
        const h = n.hijos.get(palabra[i]);
        if (!h) return false; // la palabra no estaba
        if (quita(h, i + 1)) n.hijos.delete(palabra[i]);
      }
      return !n.fin && n.hijos.size === 0;
    }
    quita(this.raiz, 0);
  }

  nodos() { // sin contar la raíz
    function cuenta(n) {
      let c = 0;
      for (const h of n.hijos.values()) c += 1 + cuenta(h);
      return c;
    }
    return cuenta(this.raiz);
  }
}
// @fin

const t = new Trie(['sol', 'sola']);
console.log(t.nodos());
t.borrar('sola');
console.log(t.nodos());
t.borrar('sol');
console.log(t.nodos());
