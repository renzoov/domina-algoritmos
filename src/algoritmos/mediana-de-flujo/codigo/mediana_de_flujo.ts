// @mostrar
function meterEn(m: number[], x: number): void {
  let i = m.push(x) - 1;
  for (; i > 0 && x < m[(i - 1) >> 1]; i = (i - 1) >> 1) m[i] = m[(i - 1) >> 1];
  m[i] = x;
}

function sacarDe(m: number[]): number {
  const menor = m[0], x = m.pop()!, n = m.length;
  if (n === 0) return menor;
  let i = 0;
  for (let h = 1; h < n; h = 2 * i + 1) {
    if (h + 1 < n && m[h + 1] < m[h]) h++;
    if (x <= m[h]) break;
    m[i] = m[h];
    i = h;
  }
  m[i] = x;
  return menor;
}

class Flujo {
  bajos: number[] = []; // la mitad baja, con el signo cambiado
  altos: number[] = []; // la mitad alta

  meter(x: number): void {
    meterEn(this.bajos, -x);
    meterEn(this.altos, -sacarDe(this.bajos)); // pasa el mayor
    if (this.altos.length > this.bajos.length) {
      meterEn(this.bajos, -sacarDe(this.altos)); // vuelve el menor
    }
  }

  mediana(): number {
    if (this.bajos.length > this.altos.length) return -this.bajos[0];
    return (this.altos[0] - this.bajos[0]) / 2;
  }
}
// @fin

const f = new Flujo();
f.meter(5);
f.meter(2);
f.meter(8);
console.log(f.mediana());
f.meter(9);
f.meter(1);
console.log(f.mediana());

export {};
