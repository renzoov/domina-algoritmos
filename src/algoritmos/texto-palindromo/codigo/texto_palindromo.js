// @mostrar
const esLetra = (c) => /[a-z0-9]/i.test(c);

function esPalindromo(frase) {
  let i = 0, j = frase.length - 1;
  while (i < j) {
    if (!esLetra(frase[i])) i++; // un espacio o un signo: se salta
    else if (!esLetra(frase[j])) j--;
    else if (frase[i].toLowerCase() !== frase[j].toLowerCase()) return false; // sin distinguir mayúsculas
    else { i++; j--; } // iguales: los dos se acercan
  }
  return true;
}
// @fin

console.log(esPalindromo('Anita, lava la tina') ? 'si' : 'no');
console.log(esPalindromo('Casa roja') ? 'si' : 'no');
