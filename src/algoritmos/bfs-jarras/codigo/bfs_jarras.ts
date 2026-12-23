// @mostrar
function jarras(ca: number, cb: number, meta: number): number { // ca y cb: lo que cabe
  const dist = new Map([['0,0', 0]]); // el estado, como texto
  const cola = [[0, 0]];
  for (let i = 0; i < cola.length; i++) {
    const [a, b] = cola[i], d = dist.get(`${a},${b}`)!;
    if (a === meta || b === meta) return d;
    const x = Math.min(a, cb - b), y = Math.min(b, ca - a); // lo que se puede pasar
    for (const s of [[ca, b], [a, cb], [0, b], [a, 0], [a - x, b + x], [a + y, b - y]]) {
      if (!dist.has(s.join())) {
        dist.set(s.join(), d + 1);
        cola.push(s);
      }
    }
  }
  return -1;
}
// @fin

console.log(jarras(3, 5, 4));
console.log(jarras(2, 4, 3));

export {};
