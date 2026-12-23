// @mostrar
function karatsuba(x: number, y: number): number {
  if (x < 10 || y < 10) return x * y; // una cifra: tabla de multiplicar
  const corte = 10 ** Math.floor(String(Math.max(x, y)).length / 2);
  const a = Math.floor(x / corte), b = x % corte; // x = a · corte + b
  const c = Math.floor(y / corte), d = y % corte;
  const altas = karatsuba(a, c);
  const bajas = karatsuba(b, d);
  const medio = karatsuba(a + b, c + d) - altas - bajas; // el tercer producto
  return altas * corte * corte + medio * corte + bajas;
}
// @fin

console.log(karatsuba(1234, 5678));

export {};
