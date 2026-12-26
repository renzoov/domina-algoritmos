// @mostrar
function mezcla(texto: string): number { // de juguete: en serio se usa SHA-256
  let h = 2026;
  for (const letra of texto) h = (h * 48271 + letra.charCodeAt(0)) % 2147483647;
  return h;
}

function arbol(bloques: string[]): number[][] {
  const niveles = [bloques.map(mezcla)]; // abajo, un hash por bloque
  while (niveles.at(-1)!.length > 1) {
    const n = niveles.at(-1)!, sube: number[] = [];
    for (let i = 0; i < n.length; i += 2) sube.push(mezcla(`${n[i]},${n[i + 1] ?? n[i]}`));
    niveles.push(sube);
  }
  return niveles; // arriba, uno solo: la raíz
}

function distintos(a: number[][], b: number[][], nivel: number, i = 0): number[] {
  if (a[nivel][i] === b[nivel][i]) return []; // iguales: no hace falta mirar debajo
  if (nivel === 0) return [i];
  return [...distintos(a, b, nivel - 1, 2 * i), ...distintos(a, b, nivel - 1, 2 * i + 1)];
}
// @fin

const a = arbol('pan sal sol mar luz pez rio uva'.split(' ')), b = arbol('pan sal sol mar luz pes rio uva'.split(' '));
console.log(a.at(-1)![0] === b.at(-1)![0] ? 'si' : 'no');
console.log(distintos(a, b, a.length - 1).join(' '));

export {};
