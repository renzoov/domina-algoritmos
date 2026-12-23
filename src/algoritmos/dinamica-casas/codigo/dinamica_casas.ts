// @mostrar
function casas(monedas: number[]): number[] {
  const mejor: number[] = []; // mejor[i]: usando solo las casas 0 a i
  for (let i = 0; i < monedas.length; i++) {
    const sinElla = i > 0 ? mejor[i - 1] : 0;
    const conElla = monedas[i] + (i > 1 ? mejor[i - 2] : 0);
    mejor.push(Math.max(sinElla, conElla));
  }
  return mejor;
}
// @fin

const xs = [6, 7, 1, 3, 8, 2, 4];
console.log(casas(xs).join(' '));

export {};
