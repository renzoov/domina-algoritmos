// @mostrar
interface Par {
  llave: number;
  valor: string;
}

class Tabla {
  private listas: Par[][];

  constructor(casillas: number) {
    this.listas = Array.from({ length: casillas }, () => []);
  }

  private listaDe(llave: number): Par[] {
    return this.listas[llave % this.listas.length];
  }

  poner(llave: number, valor: string): void {
    const par = this.listaDe(llave).find((p) => p.llave === llave);
    if (par) par.valor = valor; // ya estaba: cambia el valor
    else this.listaDe(llave).push({ llave, valor });
  }

  buscar(llave: number): string | undefined {
    return this.listaDe(llave).find((p) => p.llave === llave)?.valor;
  }

  borrar(llave: number): void {
    const lista = this.listaDe(llave);
    const i = lista.findIndex((p) => p.llave === llave);
    if (i >= 0) lista.splice(i, 1);
  }
}
// @fin

const tabla = new Tabla(5);
tabla.poner(12, 'sol');
tabla.poner(22, 'mar');
tabla.poner(7, 'luz');
console.log(tabla.buscar(22));
tabla.borrar(22);
console.log(tabla.buscar(7));
tabla.poner(7, 'pez');
console.log(tabla.buscar(7));

export {};
