// @mostrar
function huffman(veces: number[]): string[] {
  const codigos: string[] = veces.map(() => '');
  let grupos = veces.map((n, i) => ({ n, letras: [i] })); // cada letra, un grupo
  while (grupos.length > 1) {
    grupos.sort((a, b) => a.n - b.n); // con un montículo sería más rápido
    const [izq, der, ...resto] = grupos; // los dos más pequeños
    for (const i of izq.letras) codigos[i] = '0' + codigos[i];
    for (const i of der.letras) codigos[i] = '1' + codigos[i];
    grupos = [...resto, { n: izq.n + der.n, letras: [...izq.letras, ...der.letras] }];
  }
  return codigos;
}
// @fin

const xs = [45, 13, 12, 16, 9, 5];
console.log(huffman(xs).join(' '));

export {};
