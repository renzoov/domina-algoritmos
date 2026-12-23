// @mostrar
class CacheLFU {
  cabe: number;
  valor = new Map<number, number>();
  usos = new Map<number, number>();
  grupo = new Map<number, Set<number>>(); // usos -> llaves, por antigüedad
  menos = 0; // el menor número de usos

  constructor(cabe: number) {
    this.cabe = cabe;
  }

  mete(llave: number, u: number): void {
    this.usos.set(llave, u);
    if (!this.grupo.has(u)) this.grupo.set(u, new Set());
    this.grupo.get(u)!.add(llave);
  }

  usa(llave: number): void { // pasa al grupo siguiente
    const u = this.usos.get(llave)!, g = this.grupo.get(u)!;
    g.delete(llave);
    if (g.size === 0 && this.menos === u) this.menos++;
    this.mete(llave, u + 1);
  }

  lee(llave: number): number {
    const v = this.valor.get(llave);
    if (v === undefined) return -1;
    this.usa(llave);
    return v;
  }

  guarda(llave: number, valor: number): void {
    if (this.valor.has(llave)) this.usa(llave);
    else {
      if (this.valor.size === this.cabe) {
        const g = this.grupo.get(this.menos)!;
        const [viejo] = g; // el más antiguo
        g.delete(viejo);
        this.valor.delete(viejo);
        this.usos.delete(viejo);
      }
      this.mete(llave, 1);
      this.menos = 1;
    }
    this.valor.set(llave, valor);
  }
}
// @fin

const c = new CacheLFU(2);
c.guarda(1, 10);
c.guarda(2, 20);
console.log(c.lee(1));
c.guarda(3, 30);
console.log(c.lee(2));
console.log(c.lee(3));
c.guarda(4, 40);
console.log(c.lee(1));

export {};
