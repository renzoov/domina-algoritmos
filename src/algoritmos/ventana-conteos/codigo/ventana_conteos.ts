// @mostrar
function trozoCon(t: string, letras: string): string {
  const debe = new Map<string, number>(); // cuántas faltan; negativo: sobran
  for (const c of letras) debe.set(c, (debe.get(c) ?? 0) + 1);
  let faltan = letras.length, izq = 0, desde = 0, largo = Infinity;
  for (let der = 0; der < t.length; der++) {
    const n = debe.get(t[der]) ?? 0;
    if (n > 0) faltan--; // esta hacía falta
    debe.set(t[der], n - 1);
    while (faltan === 0) { // están todas
      if (der - izq + 1 < largo) [desde, largo] = [izq, der - izq + 1];
      const m = debe.get(t[izq])! + 1; // sale la de la izquierda
      debe.set(t[izq], m);
      if (m > 0) faltan++; // y vuelve a faltar
      izq++;
    }
  }
  return largo === Infinity ? '' : t.slice(desde, desde + largo);
}
// @fin

console.log(trozoCon('xaybzcab', 'abc'));

export {};
