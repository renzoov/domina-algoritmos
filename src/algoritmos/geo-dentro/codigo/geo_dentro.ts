// @mostrar
function dentro(figura: [number, number][], px: number, py: number): boolean {
  let esta = false;
  let [ax, ay] = figura.at(-1)!;
  for (const [bx, by] of figura) { // cada lado, de a hasta b
    if (ay > py !== by > py) { // el lado pasa por la altura del punto
      const corte = ax + ((py - ay) * (bx - ax)) / (by - ay);
      if (px < corte) esta = !esta; // un cruce a la derecha
    }
    [ax, ay] = [bx, by];
  }
  return esta;
}
// @fin

const u: [number, number][] = [[0, 0], [6, 0], [6, 5], [4, 5], [4, 2], [2, 2], [2, 5], [0, 5]];
console.log([[1, 3], [3, 4], [7, 1]].map(([x, y]) => (dentro(u, x, y) ? 'si' : 'no')).join(' '));

export {};
