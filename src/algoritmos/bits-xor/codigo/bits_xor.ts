// @mostrar
function sinPareja(xs: number[]): number {
  let r = 0;
  for (const x of xs) r ^= x; // los iguales se anulan
  return r;
}
// @fin

const xs = [4, 7, 9, 7, 4];
console.log(sinPareja(xs));

export {};
