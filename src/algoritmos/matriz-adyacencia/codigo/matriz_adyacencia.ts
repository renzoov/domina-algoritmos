// @mostrar
class Matriz {
  m: boolean[][];

  constructor(n: number) {
    this.m = Array.from({ length: n }, () => new Array(n).fill(false)); // una fila por nodo
  }

  une(a: number, b: number): void {
    this.m[a][b] = this.m[b][a] = true; // en los dos sentidos
  }

  hay(a: number, b: number): boolean {
    return this.m[a][b];
  }

  grado(a: number): number {
    return this.m[a].filter((x) => x).length; // hay que mirar la fila entera
  }
}
// @fin

const g = new Matriz(5);
g.une(0, 1);
g.une(0, 2);
g.une(1, 2);
g.une(1, 3);
g.une(3, 4);
console.log(g.hay(1, 3) ? 'si' : 'no');
console.log(g.hay(1, 4) ? 'si' : 'no');
console.log(g.grado(1));

export {};
