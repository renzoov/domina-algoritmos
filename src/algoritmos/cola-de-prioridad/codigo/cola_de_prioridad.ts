// @mostrar
type Tarea = { tarea: string; urgencia: number; turno: number };

function antes(a: Tarea, b: Tarea): boolean {
  if (a.urgencia !== b.urgencia) return a.urgencia < b.urgencia;
  return a.turno < b.turno; // empate: la que llegó primero
}

class ColaDePrioridad {
  datos: Tarea[] = [];
  turno = 0;

  meter(tarea: string, urgencia: number): void {
    const d = this.datos;
    d.push({ tarea, urgencia, turno: this.turno++ });
    for (let i = d.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (!antes(d[i], d[p])) break;
      [d[i], d[p]] = [d[p], d[i]];
      i = p;
    }
  }

  sacar(): string {
    const d = this.datos, primera = d[0], ultima = d.pop()!;
    if (d.length > 0) d[0] = ultima;
    for (let i = 0, h = 1; h < d.length; h = 2 * i + 1) {
      if (h + 1 < d.length && antes(d[h + 1], d[h])) h++;
      if (!antes(d[h], d[i])) break;
      [d[i], d[h]] = [d[h], d[i]];
      i = h;
    }
    return primera.tarea;
  }
}
// @fin

const c = new ColaDePrioridad();
c.meter('correo', 3);
c.meter('fuego', 1);
c.meter('foto', 3);
console.log(c.sacar());
console.log(c.sacar());
console.log(c.sacar());

export {};
