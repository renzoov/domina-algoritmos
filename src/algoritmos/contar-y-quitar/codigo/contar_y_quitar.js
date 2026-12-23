// @mostrar
function contar(palabras) {
  const veces = new Map();
  for (const p of palabras) {
    veces.set(p, (veces.get(p) ?? 0) + 1);
  }
  return veces;
}

function sinRepetir(palabras) {
  const vistas = new Set();
  const resultado = [];
  for (const p of palabras) {
    if (!vistas.has(p)) {
      vistas.add(p);
      resultado.push(p);
    }
  }
  return resultado;
}
// @fin

const palabras = 'sol mar sol luz mar sol'.split(' ');
console.log(contar(palabras).get('sol'));
console.log(sinRepetir(palabras).join(' '));
