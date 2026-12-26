// @mostrar
function medidas(elementos: number, error: number): [number, number] {
  const bits = Math.ceil((elementos * Math.log(1 / error)) / Math.LN2 ** 2);
  const funciones = Math.round((bits / elementos) * Math.LN2);
  return [bits, funciones];
}

const casillas = (h1: number, h2: number, bits: number, funciones: number): number[] => // dos hashes bastan: los demás salen de ellos
  Array.from({ length: funciones }, (_, i) => (h1 + i * h2) % bits);
// @fin

console.log(medidas(1000, 0.01).join(' '));
console.log(medidas(1000, 0.001).join(' '));
console.log(casillas(5, 7, 20, 4).join(' '));

export {};
