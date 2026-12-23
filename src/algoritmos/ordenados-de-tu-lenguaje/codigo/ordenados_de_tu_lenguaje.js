// @mostrar
// La primera posición con un valor mayor que x
function despuesDe(orden, x) {
  let a = 0, b = orden.length;
  while (a < b) {
    const m = (a + b) >> 1;
    if (orden[m] > x) b = m;
    else a = m + 1;
  }
  return a;
}

function enOrden(valores) {
  const orden = [];
  for (const x of valores) orden.splice(despuesDe(orden, x), 0, x);
  return orden;
}

function menorYSiguiente(valores, x) {
  const orden = enOrden(valores);
  return [orden[0], orden[despuesDe(orden, x)]];
}
// @fin

console.log(enOrden([8, 3, 10, 1, 6]).join(' '));
for (const x of menorYSiguiente([8, 3, 10, 1, 6], 6)) console.log(x);
