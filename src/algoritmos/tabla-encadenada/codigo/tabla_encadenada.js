// @mostrar
class Tabla {
  constructor(casillas) {
    this.listas = Array.from({ length: casillas }, () => []);
  }

  listaDe(llave) {
    return this.listas[llave % this.listas.length];
  }

  poner(llave, valor) {
    const par = this.listaDe(llave).find((p) => p.llave === llave);
    if (par) par.valor = valor; // ya estaba: cambia el valor
    else this.listaDe(llave).push({ llave, valor });
  }

  buscar(llave) {
    return this.listaDe(llave).find((p) => p.llave === llave)?.valor;
  }

  borrar(llave) {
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
