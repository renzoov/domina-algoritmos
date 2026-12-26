// @mostrar
function mezcla(texto: string): number { // un hash de 31 bits, bien revuelto
  let h = 2026;
  for (const letra of texto) h = (h * 48271 + letra.charCodeAt(0)) % 2147483647;
  for (let i = 0; i < 3; i++) h = ((h ^ (h >> 15)) * 48271) % 2147483647;
  return h;
}

function distintos(visitas: string[], m = 256): number {
  const racha: number[] = Array(m).fill(0);
  for (const v of visitas) {
    const h = mezcla(v), grupo = h % m;
    let resto = Math.floor(h / m), r = 1;
    while (resto % 2 === 0 && r < 24) { // ceros seguidos al final, más uno
      resto /= 2;
      r++;
    }
    racha[grupo] = Math.max(racha[grupo], r); // solo se guarda la mejor racha
  }
  let total = (0.7183 * m * m) / racha.reduce((s, r) => s + 2 ** -r, 0);
  const vacios = racha.filter((r) => r === 0).length;
  if (total <= 2.5 * m && vacios) total = m * Math.log(m / vacios); // con pocos, se cuentan los grupos vacíos
  return Math.round(total);
}
// @fin

console.log([1000, 20000].map((n) => distintos(Array.from({ length: 2 * n }, (_, i) => `visita${i % n}`))).join(' '));

export {};
