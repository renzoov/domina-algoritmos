// @mostrar
const LIBRE = -1, BORRADA = -2; // las llaves son 0 o más

class Conjunto {
  private datos: number[];

  constructor(casillas: number) {
    this.datos = Array(casillas).fill(LIBRE);
  }

  buscar(llave: number): number {
    const n = this.datos.length;
    for (let i = 0; i < n; i++) {
      const c = (llave + i) % n;
      if (this.datos[c] === llave) return c;
      if (this.datos[c] === LIBRE) return -1; // aquí se corta el camino
    }
    return -1;
  }

  meter(llave: number): boolean {
    if (this.buscar(llave) >= 0) return true;
    const n = this.datos.length;
    for (let i = 0; i < n; i++) {
      const c = (llave + i) % n;
      if (this.datos[c] < 0) { // libre o borrada
        this.datos[c] = llave;
        return true;
      }
    }
    return false; // está llena
  }

  borrar(llave: number): void {
    const c = this.buscar(llave);
    if (c >= 0) this.datos[c] = BORRADA;
  }
}
// @fin

const tabla = new Conjunto(7);
for (const n of [10, 17, 4]) tabla.meter(n);
tabla.borrar(17);
console.log(tabla.buscar(4) >= 0 ? 'si' : 'no');
console.log(tabla.buscar(17) >= 0 ? 'si' : 'no');

export {};
