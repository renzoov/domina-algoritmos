// @mostrar
function tablaZ(t: string): number[] {
  const n = t.length, z: number[] = Array(n).fill(0);
  z[0] = n;
  let izq = 0, der = 0; // el tramo conocido que llega más lejos: [izq, der)
  for (let i = 1; i < n; i++) {
    if (i < der) z[i] = Math.min(der - i, z[i - izq]); // se copia lo que ya se sabe
    while (i + z[i] < n && t[z[i]] === t[i + z[i]]) z[i]++; // se compara solo lo nuevo
    if (i + z[i] > der) { izq = i; der = i + z[i]; }
  }
  return z;
}
// @fin

console.log(tablaZ('ABABCABAB').join(' '));

export {};
