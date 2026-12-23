// @mostrar
// JavaScript no trae cola doble: esta usa dos contadores
class ColaDoble {
  datos = new Map();
  inicio = 0; // el primero
  fin = 0; // uno después del último

  meterDelante(x) { this.datos.set(--this.inicio, x); }
  meterDetras(x) { this.datos.set(this.fin++, x); }
  sacarDelante() { return this.#sacar(this.inicio++); }
  sacarDetras() { return this.#sacar(--this.fin); }

  #sacar(i) {
    const x = this.datos.get(i);
    this.datos.delete(i);
    return x;
  }
}

function girar(valores, k) {
  if (valores.length === 0) return [];
  const cola = new ColaDoble();
  for (const x of valores) cola.meterDetras(x);
  for (let i = 0; i < Math.abs(k); i++) {
    if (k > 0) cola.meterDelante(cola.sacarDetras());
    else cola.meterDetras(cola.sacarDelante());
  }
  return valores.map(() => cola.sacarDelante());
}
// @fin

console.log(girar([1, 2, 3, 4, 5], 2).join(' '));
console.log(girar([1, 2, 3, 4, 5], -1).join(' '));
