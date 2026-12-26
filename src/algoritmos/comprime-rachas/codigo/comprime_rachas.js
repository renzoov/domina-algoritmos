// @mostrar
function comprime(t) {
  const piezas = [];
  for (let i = 0, j = 0; i < t.length; i = j) {
    while (j < t.length && t[j] === t[i]) j++; // la racha sigue
    piezas.push(`${j - i}${t[i]}`); // cuántas y cuál
  }
  return piezas.join('');
}

function descomprime(c) {
  const piezas = [];
  let veces = 0;
  for (const x of c) {
    if (x >= '0' && x <= '9') veces = veces * 10 + Number(x); // puede tener varias cifras
    else {
      piezas.push(x.repeat(veces));
      veces = 0;
    }
  }
  return piezas.join('');
}
// @fin

const c = comprime('.....##....#');
console.log(c);
console.log(descomprime(c));
