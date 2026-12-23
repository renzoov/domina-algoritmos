import { readFileSync } from 'node:fs';

// @mostrar
class ListaDinamica {
  private datos: number[] = new Array(1);
  capacidad = 1;
  cantidad = 0;

  agregar(valor: number): void {
    if (this.cantidad === this.capacidad) {
      this.mudar(this.capacidad * 2);
    }
    this.datos[this.cantidad] = valor;
    this.cantidad++;
  }

  quitar(): number {
    if (this.cantidad === 0) throw new Error('la lista está vacía');
    this.cantidad--;
    const valor = this.datos[this.cantidad];
    if (this.cantidad > 0 && this.cantidad === Math.floor(this.capacidad / 4)) {
      this.mudar(Math.floor(this.capacidad / 2));
    }
    return valor;
  }

  private mudar(capacidad: number): void {
    const nuevos: number[] = new Array(capacidad);
    for (let i = 0; i < this.cantidad; i++) {
      nuevos[i] = this.datos[i];
    }
    this.datos = nuevos;
    this.capacidad = capacidad;
  }

  ver(): number[] {
    return this.datos.slice(0, this.cantidad);
  }
}
// @fin

// Cada línea trae números para agregar y guiones para quitar el último. Muestra cantidad/capacidad y la lista
for (const linea of readFileSync(0, 'utf8').trim().split('\n')) {
  const lista = new ListaDinamica();
  for (const campo of linea.trim().split(/\s+/)) {
    if (campo === '-') lista.quitar();
    else lista.agregar(Number(campo));
  }
  console.log(`${lista.cantidad}/${lista.capacidad}: ${lista.ver().join(' ')}`.trim());
}
