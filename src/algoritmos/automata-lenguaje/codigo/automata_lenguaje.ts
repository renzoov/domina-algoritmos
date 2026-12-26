// @mostrar
const FECHA = /(\d{4})-(\d{2})-(\d{2})/g; // la g: todas, no solo la primera

const fechas = (texto: string): string[] => texto.match(FECHA) ?? []; // sin ninguna, match da null
const darLaVuelta = (texto: string): string => texto.replace(FECHA, '$3/$2/$1'); // cada paréntesis, por su número
// @fin

const t = 'del 2026-12-25 al 2027-01-06';
console.log(fechas(t).join(' '));
console.log(darLaVuelta(t));

export {};
