// @mostrar
function claves(n) {
  const halladas = [], clave = [];
  function probar() {
    if (clave.length === n) { // completa: se apunta
      halladas.push(clave.join(''));
      return;
    }
    for (const cifra of '01') {
      if (cifra === '1' && clave[clave.length - 1] === '1') continue; // no se permite
      clave.push(cifra); // elegir
      probar(); // seguir
      clave.pop(); // deshacer
    }
  }
  probar();
  return halladas;
}
// @fin

console.log(claves(3).join(' '));
