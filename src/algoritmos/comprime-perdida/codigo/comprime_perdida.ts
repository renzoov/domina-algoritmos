// @mostrar
const redondea = (tonos: number[], paso: number): number[] =>
  tonos.map((x) => Math.floor((x + paso / 2) / paso) * paso); // al múltiplo más cercano

const mayorError = (a: number[], b: number[]): number => Math.max(...a.map((x, i) => Math.abs(x - b[i])));
// @fin

const tonos = [98, 101, 97, 103, 180, 184, 181, 186], nuevos = redondea(tonos, 32);
console.log(nuevos.join(' '));
console.log(mayorError(tonos, nuevos));

export {};
