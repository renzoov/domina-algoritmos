// @mostrar
function importancia(enlaces: number[][]): number[] {
  const n = enlaces.length, todas = [...enlaces.keys()];
  let peso: number[] = new Array(n).fill(1 / n); // al empezar, todas igual
  for (let vuelta = 0; vuelta < 50; vuelta++) {
    const nuevo: number[] = new Array(n).fill(0.15 / n); // quien se cansa salta a cualquiera
    enlaces.forEach((salidas, pagina) => {
      const destinos = salidas.length ? salidas : todas; // sin enlaces: también a cualquiera
      for (const v of destinos) nuevo[v] += (0.85 * peso[pagina]) / destinos.length;
    });
    peso = nuevo;
  }
  return peso.map((p) => Math.round(100 * p));
}
// @fin

const g = [[1, 2], [2], [0], [2]];
console.log(importancia(g).join(' '));

export {};
