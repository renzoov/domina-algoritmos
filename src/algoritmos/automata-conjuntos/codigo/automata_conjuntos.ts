// @mostrar
const FLECHAS: Record<string, number[]> = { '0a': [0, 1], '0b': [0], '1b': [2] }; // con la a, del 0 salen dos
const FINAL = 2;

function avanza(estados: number[], c: string): number[] { // todos los sitios donde se puede estar
  const nuevos = new Set(estados.flatMap((e) => FLECHAS[e + c] ?? []));
  return [...nuevos].sort();
}

function acepta(texto: string): boolean {
  let estados = [0];
  for (const c of texto) estados = avanza(estados, c);
  return estados.includes(FINAL); // basta con que uno acepte
}

function determinista(): number { // cada conjunto distinto será un estado
  const vistos = new Set(['0']), porVer = [[0]];
  while (porVer.length) {
    const s = porVer.pop()!;
    for (const c of 'ab') {
      const t = avanza(s, c);
      if (vistos.has(t.join())) continue;
      vistos.add(t.join());
      porVer.push(t);
    }
  }
  return vistos.size;
}
// @fin

console.log(acepta('aab') ? 'si' : 'no');
console.log(acepta('aba') ? 'si' : 'no');
console.log(determinista());

export {};
