// @mostrar
class Monticulo {
  datos: number[] = [];

  meter(x: number): void {
    const d = this.datos;
    d.push(x); // al final, para no dejar huecos
    let i = d.length - 1;
    while (i > 0) {
      const padre = (i - 1) >> 1;
      if (d[padre] <= d[i]) break; // ya está en su sitio
      [d[i], d[padre]] = [d[padre], d[i]];
      i = padre;
    }
  }
}
// @fin

const m = new Monticulo();
m.meter(5);
m.meter(9);
m.meter(4);
m.meter(1);
m.meter(2);
console.log(m.datos.join(' '));

export {};
