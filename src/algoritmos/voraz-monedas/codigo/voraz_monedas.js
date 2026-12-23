// @mostrar
function cambio(monedas, falta) { // monedas de mayor a menor
  const devueltas = [];
  for (const m of monedas) {
    while (falta >= m) { // mientras quepa la más grande
      devueltas.push(m);
      falta -= m;
    }
  }
  return devueltas;
}
// @fin

const xs = [50, 20, 10, 5, 2, 1];
const ys = [4, 3, 1];
console.log(cambio(xs, 88).join(' '));
console.log(cambio(ys, 6).join(' '));
