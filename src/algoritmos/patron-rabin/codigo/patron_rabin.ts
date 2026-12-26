// @mostrar
const BASE = 256, M = 1_000_003; // M: un primo

function buscar(texto: string, patron: string): number {
  const n = texto.length, m = patron.length, cod = (t: string, i: number) => t.charCodeAt(i);
  if (m > n) return -1;
  let huella = 0, ventana = 0, alta = 1; // alta: lo que vale la primera letra
  for (let i = 1; i < m; i++) alta = (alta * BASE) % M;
  for (let i = 0; i < m; i++) {
    huella = (huella * BASE + cod(patron, i)) % M;
    ventana = (ventana * BASE + cod(texto, i)) % M;
  }
  for (let i = 0; i + m <= n; i++) {
    if (ventana === huella && texto.slice(i, i + m) === patron) return i; // misma huella: se comprueba
    if (i + m === n) break;
    const queda = (ventana + M - (cod(texto, i) * alta) % M) % M; // sale una letra…
    ventana = (queda * BASE + cod(texto, i + m)) % M; // …y entra otra
  }
  return -1;
}
// @fin

console.log(buscar('3141592653', '265'));

export {};
