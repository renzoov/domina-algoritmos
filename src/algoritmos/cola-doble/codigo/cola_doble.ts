// @mostrar
// TypeScript no trae cola doble: esta usa dos contadores
class ColaDoble<T> {
  private datos = new Map<number, T>();
  private inicio = 0; // el primero
  private fin = 0; // uno después del último

  meterDelante(x: T): void { this.datos.set(--this.inicio, x); }
  meterDetras(x: T): void { this.datos.set(this.fin++, x); }
  sacarDelante(): T { return this.sacar(this.inicio++); }
  sacarDetras(): T { return this.sacar(--this.fin); }

  private sacar(i: number): T {
    const x = this.datos.get(i)!;
    this.datos.delete(i);
    return x;
  }
}

function girar(valores: number[], k: number): number[] {
  if (valores.length === 0) return [];
  const cola = new ColaDoble<number>();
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

export {};
