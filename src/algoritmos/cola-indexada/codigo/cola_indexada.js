// @mostrar
class ColaIndexada {
  m = []; // montículo de tareas
  pos; // dónde está cada una

  constructor(n) { // tareas de la 0 a la n - 1
    this.pos = new Array(n).fill(-1);
    this.pri = new Array(n).fill(0);
  }

  pon(t, p) { // añade, o cambia si ya estaba
    this.pri[t] = p;
    if (this.pos[t] === -1) this.pos[t] = this.m.push(t) - 1;
    this.sube(this.pos[t]); // solo una de las dos hará algo
    this.baja(this.pos[t]);
  }

  saca() {
    const t = this.m[0];
    this.cambia(0, this.m.length - 1);
    this.m.pop();
    this.pos[t] = -1;
    this.baja(0);
    return t;
  }

  cambia(i, j) { // el único sitio que toca pos
    const { m, pos } = this;
    [m[i], m[j]] = [m[j], m[i]];
    pos[m[i]] = i;
    pos[m[j]] = j;
  }

  menor(i, j) {
    return this.pri[this.m[i]] < this.pri[this.m[j]];
  }

  sube(i) {
    for (let p = (i - 1) >> 1; i > 0 && this.menor(i, p); i = p, p = (i - 1) >> 1) this.cambia(i, p);
  }

  baja(i) {
    for (let h = 2 * i + 1; h < this.m.length; h = 2 * i + 1) {
      if (h + 1 < this.m.length && this.menor(h + 1, h)) h++;
      if (!this.menor(h, i)) return;
      this.cambia(i, h);
      i = h;
    }
  }
}
// @fin

const q = new ColaIndexada(3);
q.pon(0, 50);
q.pon(1, 20);
q.pon(2, 30);
q.pon(0, 10);
console.log(q.saca());
console.log(q.saca());
console.log(q.saca());
