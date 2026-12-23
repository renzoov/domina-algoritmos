// @mostrar
class Monticulo {
  constructor(datos) {
    this.datos = datos; // ya cumple la regla
  }

  sacar() {
    const d = this.datos, menor = d[0], ultimo = d.pop();
    if (d.length > 0) {
      d[0] = ultimo; // el último tapa el hueco
      this.hundir(0);
    }
    return menor;
  }

  hundir(i) {
    const d = this.datos, n = d.length;
    while (2 * i + 1 < n) {
      let h = 2 * i + 1;
      if (h + 1 < n && d[h + 1] < d[h]) h++; // el menor de los dos hijos
      if (d[i] <= d[h]) break;
      [d[i], d[h]] = [d[h], d[i]];
      i = h;
    }
  }
}
// @fin

const m = new Monticulo([1, 4, 2, 9, 5, 7, 3]);
console.log(m.sacar());
console.log(m.sacar());
console.log(m.sacar());
console.log(m.datos.join(' '));
