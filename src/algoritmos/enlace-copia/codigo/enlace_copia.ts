// @mostrar
class Nodo {
  valor: number;
  sig: Nodo | null = null;
  atajo: Nodo | null = null;
  constructor(valor: number) {
    this.valor = valor;
  }
}

function copiar(inicio: Nodo | null): Nodo | null {
  const copia = new Map<Nodo | null, Nodo | null>([[null, null]]); // original → su copia
  for (let n = inicio; n; n = n.sig) copia.set(n, new Nodo(n.valor)); // 1. los nodos, sin flechas
  for (let n = inicio; n; n = n.sig) { // 2. las flechas, traducidas
    copia.get(n)!.sig = copia.get(n.sig)!;
    copia.get(n)!.atajo = copia.get(n.atajo)!;
  }
  return copia.get(inicio)!;
}
// @fin

const [a, b, c] = [7, 3, 9].map((v) => new Nodo(v));
[a.sig, b.sig, a.atajo, b.atajo, c.atajo] = [b, c, c, b, a];
const nueva = copiar(a), sale: string[] = [];
a.valor = b.valor = c.valor = 0;
for (let n = nueva; n; n = n.sig) sale.push(`${n.valor}-${n.atajo!.valor}`);
console.log(sale.join(' '));

export {};
