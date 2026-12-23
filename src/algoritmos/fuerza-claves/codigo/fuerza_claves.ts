// @mostrar
function claves(letras: string[], largo: number): string[] {
  const todas: string[] = [];
  for (let n = 0; n < letras.length ** largo; n++) { // una opción por número
    let clave = '', resto = n;
    for (let i = 0; i < largo; i++) {
      clave = letras[resto % letras.length] + clave; // la última cifra
      resto = Math.floor(resto / letras.length); // y se quita
    }
    todas.push(clave);
  }
  return todas;
}
// @fin

const xs = ['a', 'b', 'c'];
console.log(claves(xs, 2).join(' '));

export {};
