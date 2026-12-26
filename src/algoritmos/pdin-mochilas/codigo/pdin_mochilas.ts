// @mostrar
const vacia = (meta: number): number[] => [1, ...Array(meta).fill(0)];

function unaVez(xs: number[], meta: number): number {
  const d = vacia(meta);
  for (const x of xs)
    for (let s = meta; s >= x; s--) d[s] += d[s - x]; // de mayor a menor: cada x se usa una vez
  return d[meta];
}

function sinLimite(xs: number[], meta: number): number {
  const d = vacia(meta);
  for (const x of xs)
    for (let s = x; s <= meta; s++) d[s] += d[s - x]; // de menor a mayor: x se puede repetir
  return d[meta];
}

function conOrden(xs: number[], meta: number): number {
  const d = vacia(meta);
  for (let s = 1; s <= meta; s++) // las sumas, por fuera
    for (const x of xs) if (x <= s) d[s] += d[s - x]; // cualquiera puede ser el último
  return d[meta];
}
// @fin

console.log(unaVez([1, 2, 3], 4), sinLimite([1, 2, 3], 4), conOrden([1, 2, 3], 4));

export {};
