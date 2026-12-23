// @mostrar
function casilla(texto: string, casillas: number): number {
  let h = 0;
  for (let i = 0; i < texto.length; i++) {
    h = (h * 31 + texto.charCodeAt(i)) % casillas;
  }
  return h;
}
// @fin

console.log(casilla('amor', 101));
console.log(casilla('roma', 101));

export {};
