// @mostrar
const M = 1_000_000_007n;

class Combinaciones {
  private fact = [1n];
  private inv: bigint[] = [];

  constructor(n: number) {
    for (let i = 1; i <= n; i++) this.fact[i] = this.fact[i - 1] * BigInt(i) % M;
    let r = 1n;
    for (let b = this.fact[n], e = M - 2n; e > 0n; e >>= 1n, b = b * b % M) {
      if (e & 1n) r = r * b % M; // un solo inverso con potencia
    }
    this.inv = Array(n + 1).fill(r);
    for (let i = n; i > 0; i--) this.inv[i - 1] = this.inv[i] * BigInt(i) % M; // los demás, hacia atrás
  }

  cuantas(n: number, k: number): number {
    if (k < 0 || k > n) return 0;
    return Number(this.fact[n] * this.inv[k] % M * this.inv[n - k] % M);
  }
}
// @fin

const tabla = new Combinaciones(1000);
console.log(tabla.cuantas(5, 2));
console.log(tabla.cuantas(1000, 500));

export {};
