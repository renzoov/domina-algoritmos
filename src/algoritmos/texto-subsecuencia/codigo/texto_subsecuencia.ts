// @mostrar
function esSubsecuencia(corta: string, larga: string): boolean {
  let i = 0; // cuántas letras de la corta ya están
  for (const c of larga) {
    if (i < corta.length && corta[i] === c) i++; // encontrada: a por la siguiente
  }
  return i === corta.length;
}
// @fin

console.log(esSubsecuencia('mulo', 'murcielago') ? 'si' : 'no');
console.log(esSubsecuencia('lomo', 'murcielago') ? 'si' : 'no');

export {};
