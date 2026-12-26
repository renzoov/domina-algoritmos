// @mostrar
function sigue(n) { // la «flecha» de n
  let s = 0;
  for (; n > 0; n = Math.floor(n / 10)) s += (n % 10) ** 2;
  return s;
}

function llegaAUno(n) {
  let lento = n, rapido = n;
  do {
    lento = sigue(lento);
    rapido = sigue(sigue(rapido));
  } while (lento !== rapido); // siempre acaban en un ciclo
  return lento === 1; // el del 1 se señala a sí mismo
}
// @fin

console.log([19, 4].map((n) => (llegaAUno(n) ? 'si' : 'no')).join(' '));
