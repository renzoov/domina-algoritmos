// @mostrar
class Red {
  v: number[][];

  constructor(n: number) {
    this.v = Array.from({ length: n }, () => []); // una lista por nodo
  }

  une(a: number, b: number): void {
    this.v[a].push(b); // en los dos sentidos
    this.v[b].push(a);
  }

  vecinos(a: number): number[] {
    return this.v[a]; // ya están juntos
  }
}
// @fin

const g = new Red(5);
g.une(0, 1);
g.une(0, 2);
g.une(1, 2);
g.une(1, 3);
g.une(3, 4);
console.log(g.vecinos(1).join(' '));
console.log(g.vecinos(4).join(' '));

export {};
