// @mostrar
class CacheLRU<K, V> {
  private datos = new Map<K, V>(); // un Map recuerda el orden en que se guardó
  private cabe: number;

  constructor(cabe: number) {
    this.cabe = cabe;
  }

  lee(llave: K): V | undefined {
    if (!this.datos.has(llave)) return undefined;
    const valor = this.datos.get(llave)!;
    this.datos.delete(llave); // sale y vuelve a entrar: ahora es el más reciente
    this.datos.set(llave, valor);
    return valor;
  }

  guarda(llave: K, valor: V): void {
    this.datos.delete(llave);
    this.datos.set(llave, valor);
    if (this.datos.size > this.cabe) this.datos.delete(this.datos.keys().next().value!); // fuera el más antiguo
  }
}
// @fin

const c = new CacheLRU<string, number>(2);
c.guarda('a', 1);
c.guarda('b', 2);
c.lee('a');
c.guarda('c', 3);
console.log(['a', 'b', 'c'].map((k) => c.lee(k) ?? 'no').join(' '));

export {};
