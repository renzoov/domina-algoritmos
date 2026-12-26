// @mostrar
function sonAnagramas(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const veces: number[] = Array(26).fill(0); // un contador por letra, de la a a la z
  for (let i = 0; i < a.length; i++) {
    veces[a.charCodeAt(i) - 97]++; // la primera suma; 97 es la a
    veces[b.charCodeAt(i) - 97]--; // la segunda resta
  }
  return veces.every((v) => v === 0); // todo compensado
}
// @fin

for (const [a, b] of [['roma', 'amor'], ['masa', 'sama'], ['casa', 'saca'], ['casa', 'cosa']]) {
  console.log(sonAnagramas(a, b) ? 'si' : 'no');
}

export {};
