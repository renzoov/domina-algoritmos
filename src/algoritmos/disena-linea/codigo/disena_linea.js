// @mostrar
class Red {
  reloj = 0;
  mensajes = new Map(); // quién -> [{ momento, texto }], en orden
  siguen = new Map();

  sigue(a, b) {
    if (!this.siguen.has(a)) this.siguen.set(a, new Set());
    this.siguen.get(a).add(b);
  }

  publica(quien, texto) {
    if (!this.mensajes.has(quien)) this.mensajes.set(quien, []);
    this.mensajes.get(quien).push({ momento: ++this.reloj, texto });
  }

  linea(quien, k) {
    const listas = [...new Set([quien, ...(this.siguen.get(quien) ?? [])])].map((x) => this.mensajes.get(x) ?? []);
    const i = listas.map((xs) => xs.length - 1); // el más nuevo de cada una
    const sale = [];
    while (sale.length < k) {
      let mejor = -1;
      listas.forEach((xs, l) => {
        if (i[l] >= 0 && (mejor < 0 || xs[i[l]].momento > listas[mejor][i[mejor]].momento)) mejor = l;
      });
      if (mejor < 0) break; // no quedan mensajes
      sale.push(listas[mejor][i[mejor]--].texto);
    }
    return sale;
  }
}
// @fin

const r = new Red();
r.sigue('ana', 'luis');
r.sigue('ana', 'eva');
for (const [q, t] of [['luis', 'm1'], ['eva', 'm2'], ['sara', 'm3'], ['luis', 'm4'], ['ana', 'm5']]) r.publica(q, t);
console.log(r.linea('ana', 3).join(' '));
