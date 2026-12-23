// @mostrar
function minimas(monedas: number[], total: number): number { // -1 si no se puede
  const d = [0];
  for (let i = 1; i <= total; i++) {
    d[i] = Infinity;
    for (const m of monedas) {
      if (m <= i) d[i] = Math.min(d[i], 1 + d[i - m]); // la última moneda fue m
    }
  }
  return d[total] === Infinity ? -1 : d[total];
}

function maneras(monedas: number[], total: number): number {
  const d = [1, ...Array(total).fill(0)];
  for (const m of monedas) { // primero las monedas: así 1+3 y 3+1 son la misma
    for (let i = m; i <= total; i++) d[i] += d[i - m];
  }
  return d[total];
}
// @fin

const ms = [1, 3, 4];
console.log(minimas(ms, 6));
console.log(maneras(ms, 6));

export {};
