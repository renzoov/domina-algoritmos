// @mostrar
function lcp(t: string, sufijos: number[]): number[] {
  const n = t.length, puesto: number[] = Array(n), res: number[] = Array(n).fill(0);
  sufijos.forEach((i, k) => { puesto[i] = k; }); // en qué puesto quedó el sufijo i
  let h = 0;
  for (let i = 0; i < n; i++) { // en el orden del texto, no en el del arreglo
    if (puesto[i] === 0) { h = 0; continue; } // el primero no tiene anterior
    const j = sufijos[puesto[i] - 1]; // el sufijo que va justo antes
    while (i + h < n && j + h < n && t[i + h] === t[j + h]) h++;
    res[puesto[i]] = h;
    h = Math.max(0, h - 1); // el siguiente comparte, como mínimo, una menos
  }
  return res;
}
// @fin

const t = 'banana', s = [...t].map((_, i) => i).sort((a, b) => (t.slice(a) < t.slice(b) ? -1 : 1));
console.log(lcp(t, s).join(' '));

export {};
