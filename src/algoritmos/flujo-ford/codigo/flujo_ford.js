// @mostrar
function flujoMaximo(cabe, inicio, fin) {
  const resto = cabe.map((fila) => [...fila]); // lo que aún cabe en cada sentido
  const empuja = (nodo, agua, vistos) => {
    if (nodo === fin) return agua;
    vistos.add(nodo);
    for (const v of resto.keys()) {
      if (resto[nodo][v] === 0 || vistos.has(v)) continue;
      const pasa = empuja(v, Math.min(agua, resto[nodo][v]), vistos);
      if (pasa > 0) {
        resto[nodo][v] -= pasa;
        resto[v][nodo] += pasa; // se podrá devolver
        return pasa;
      }
    }
    return 0;
  };
  let total = 0, pasa = 0;
  while ((pasa = empuja(inicio, Infinity, new Set())) > 0) total += pasa;
  return total;
}
// @fin

const g = [[0, 3, 3, 0], [0, 0, 3, 3], [0, 0, 0, 3], [0, 0, 0, 0]];
console.log(flujoMaximo(g, 0, 3));
