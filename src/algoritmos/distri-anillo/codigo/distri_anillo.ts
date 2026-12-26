// @mostrar
function mezcla(texto: string): number { // un hash de 31 bits, bien revuelto
  let h = 2026;
  for (const letra of texto) h = (h * 48271 + letra.charCodeAt(0)) % 2147483647;
  for (let i = 0; i < 3; i++) h = ((h ^ (h >> 15)) * 48271) % 2147483647;
  return h;
}

class Anillo {
  private puntos: [number, string][] = []; // parejas [sitio, servidor], en orden

  llega(servidor: string, copias = 100): void {
    for (let i = 0; i < copias; i++) this.puntos.push([mezcla(`${servidor}#${i}`), servidor]); // en muchos sitios
    this.puntos.sort((a, b) => a[0] - b[0]);
  }

  deQuien(clave: string): string { // el primer punto siguiendo el círculo
    const h = mezcla(clave);
    let a = 0, b = this.puntos.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (this.puntos[m][0] < h) a = m + 1;
      else b = m;
    }
    return this.puntos[a % this.puntos.length][1];
  }
}
// @fin

const claves = Array.from({ length: 1000 }, (_, i) => `clave${i}`);
const anillo = new Anillo();
for (const s of 'ABCD') anillo.llega(s);
const antes = claves.map((c) => anillo.deQuien(c));
anillo.llega('E');
const conResto = claves.filter((c) => mezcla(c) % 4 !== mezcla(c) % 5).length;
const conAnillo = claves.filter((c, i) => anillo.deQuien(c) !== antes[i]).length;
console.log(conResto, conAnillo);

export {};
