// @mostrar
function grupos(red) {
  const n = red.length;
  const entra = new Array(n).fill(0), bajo = new Array(n).fill(0);
  const grupo = new Array(n).fill(-1), pila = [];
  let reloj = 0, k = 0;
  const baja = (x) => {
    entra[x] = bajo[x] = ++reloj;
    pila.push(x);
    for (const v of red[x]) {
      if (!entra[v]) { // nuevo: se baja a él
        baja(v);
        bajo[x] = Math.min(bajo[x], bajo[v]);
      } else if (grupo[v] === -1) { // sigue en la pila: se puede volver a él
        bajo[x] = Math.min(bajo[x], entra[v]);
      }
    }
    if (bajo[x] === entra[x]) { // x es el principio de un grupo
      while (grupo[x] === -1) grupo[pila.pop()] = k;
      k++;
    }
  };
  for (let x = 0; x < n; x++) if (!entra[x]) baja(x);
  return grupo;
}
// @fin

const g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];
console.log(grupos(g).join(' '));
