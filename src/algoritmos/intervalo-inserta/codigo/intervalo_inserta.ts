// @mostrar
type Rato = [number, number];

function inserta(ratos: Rato[], [desde, hasta]: Rato): Rato[] {
  let i = 0;
  const sale: Rato[] = [];
  while (i < ratos.length && ratos[i][1] < desde) sale.push(ratos[i++]); // acaban antes: iguales
  for (; i < ratos.length && ratos[i][0] <= hasta; i++) { // se tocan: se pegan al nuevo
    desde = Math.min(desde, ratos[i][0]);
    hasta = Math.max(hasta, ratos[i][1]);
  }
  sale.push([desde, hasta]);
  return sale.concat(ratos.slice(i)); // empiezan después: iguales
}
// @fin

const r = inserta([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]);
console.log(r.map((x) => x.join('-')).join(' '));

export {};
