// @mostrar
function bastan(calles: number[][], k: number): boolean {
  if (!calles.length) return true; // todas vigiladas
  if (k === 0) return false;
  return calles[0].some((x) => bastan(calles.filter((c) => !c.includes(x)), k - 1)); // una punta u otra
}
// @fin

const calles = [[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]];
console.log([2, 3].map((k) => (bastan(calles, k) ? 'si' : 'no')).join(' '));

export {};
