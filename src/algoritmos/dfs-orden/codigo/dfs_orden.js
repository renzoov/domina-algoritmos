// @mostrar
function dfs(red, inicio) {
  const vistos = new Set(); // un Set recuerda el orden de entrada
  const baja = (nodo) => {
    vistos.add(nodo);
    for (const v of red[nodo]) {
      if (!vistos.has(v)) baja(v); // hasta el fondo, antes de mirar el siguiente
    }
  };
  baja(inicio);
  return [...vistos];
}

function dfsPila(red, inicio) {
  const vistos = new Set(), pila = [inicio];
  while (pila.length) {
    const nodo = pila.pop();
    if (vistos.has(nodo)) continue; // pudo entrar varias veces
    vistos.add(nodo);
    for (const v of [...red[nodo]].reverse()) { // al revés: el primero queda arriba
      if (!vistos.has(v)) pila.push(v);
    }
  }
  return [...vistos];
}
// @fin

const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
console.log(dfs(g, 0).join(' '));
console.log(dfsPila(g, 0).join(' '));
