// @mostrar
class Nodo {
  valor: number;
  vecinos: Nodo[] = [];
  constructor(valor: number) {
    this.valor = valor;
  }
}

function clonar(inicio: Nodo): Nodo {
  const copia = new Map([[inicio, new Nodo(inicio.valor)]]); // original → su copia
  const pendientes = [inicio];
  while (pendientes.length) {
    const n = pendientes.pop()!;
    for (const v of n.vecinos) {
      if (!copia.has(v)) { // primera vez que se ve
        copia.set(v, new Nodo(v.valor));
        pendientes.push(v);
      }
      copia.get(n)!.vecinos.push(copia.get(v)!); // siempre se une con la copia
    }
  }
  return copia.get(inicio)!;
}
// @fin

const nodos = [1, 2, 3, 4].map((v) => new Nodo(v));
[[1, 3], [0, 2], [1, 3], [0, 2]].forEach((vs, i) => { nodos[i].vecinos = vs.map((v) => nodos[v]); });
const uno = clonar(nodos[0]);
for (const n of nodos) n.vecinos.length = 0;
const [dos, cuatro] = uno.vecinos;
console.log([uno, dos, dos.vecinos[1], cuatro].map((n) => `${n.valor}:${n.vecinos.map((v) => v.valor)}`).join(' '));

export {};
