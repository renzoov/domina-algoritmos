// @mostrar
function enBits(x: number): string { // en 8 bits
  return (x & 0xff).toString(2).padStart(8, '0'); // & 0xff: solo los 8 últimos
}

function conSigno(byte: number): number { // de 0 a 255 → de -128 a 127
  return byte & 0x80 ? byte - 256 : byte;
}
// @fin

console.log(enBits(-5));
console.log(conSigno(251));

export {};
