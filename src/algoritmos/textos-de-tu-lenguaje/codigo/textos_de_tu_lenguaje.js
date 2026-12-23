// @mostrar
const texto = 'sol,mar,luz';
const largo = texto.length;                  // 11
const tramo = texto.slice(4, 7);             // mar
const donde = texto.indexOf('mar');          // 4; -1 si no está
const grande = texto.toUpperCase();          // SOL,MAR,LUZ
const nuevo = texto.replaceAll('mar', 'rio'); // sol,rio,luz
const partes = texto.split(',');             // sol / mar / luz
const unido = partes.toReversed().join('-'); // luz-mar-sol
// @fin

console.log(largo);
console.log(tramo);
console.log(donde);
console.log(grande);
console.log(nuevo);
console.log(unido);
