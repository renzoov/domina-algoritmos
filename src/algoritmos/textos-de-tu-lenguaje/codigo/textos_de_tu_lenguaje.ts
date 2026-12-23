// @mostrar
const texto: string = 'sol,mar,luz';
const largo: number = texto.length;          // 11
const tramo: string = texto.slice(4, 7);     // mar
const donde: number = texto.indexOf('mar');  // 4; -1 si no está
const grande: string = texto.toUpperCase();  // SOL,MAR,LUZ
const nuevo: string = texto.replaceAll('mar', 'rio');
const partes: string[] = texto.split(',');   // sol / mar / luz
const unido: string = [...partes].reverse().join('-');
// @fin

console.log(largo);
console.log(tramo);
console.log(donde);
console.log(grande);
console.log(nuevo);
console.log(unido);

export {};
