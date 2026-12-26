// @mostrar
function escalera(desde: string, hasta: string, palabras: string[]): number {
  const moldes = (p: string) => [...p].map((_, i) => p.slice(0, i) + '*' + p.slice(i + 1)); // masa → *asa, m*sa…
  const grupos = new Map<string, string[]>();
  for (const p of palabras) for (const m of moldes(p)) grupos.set(m, [...(grupos.get(m) ?? []), p]);
  const cola: [string, number][] = [[desde, 1]], vistas = new Set([desde]);
  for (const [p, n] of cola) { // la cola crece mientras se recorre
    if (p === hasta) return n;
    for (const m of moldes(p)) {
      for (const otra of grupos.get(m) ?? []) {
        if (vistas.has(otra)) continue;
        vistas.add(otra);
        cola.push([otra, n + 1]);
      }
      grupos.delete(m); // cada molde se usa una sola vez
    }
  }
  return 0;
}
// @fin

console.log(escalera('masa', 'peso', ['casa', 'cosa', 'mesa', 'pesa', 'coso', 'peso']));

export {};
