// @mostrar
function ordenes(letras) {
  const hallados = [], orden = [];
  const usada = letras.map(() => false);
  function probar() {
    if (orden.length === letras.length) {
      hallados.push(orden.join(''));
      return;
    }
    for (let i = 0; i < letras.length; i++) {
      if (usada[i]) continue; // ya está puesta
      usada[i] = true; // elegir
      orden.push(letras[i]);
      probar(); // seguir
      orden.pop(); // deshacer las dos cosas
      usada[i] = false;
    }
  }
  probar();
  return hallados;
}
// @fin

const xs = ['A', 'B', 'C'];
console.log(ordenes(xs).join(' '));
