// @mostrar
interface Punto {
  x: number;
  y: number;
}

// Map compara objetos por referencia: usamos un texto como llave
function clave(punto: Punto): string {
  return `${punto.x},${punto.y}`;
}
// @fin

const tesoros = new Map([[clave({ x: 2, y: 3 }), 'vacio'], [clave({ x: 5, y: 1 }), 'mapa']]);
tesoros.set(clave({ x: 2, y: 3 }), 'cofre');
console.log(tesoros.get(clave({ x: 2, y: 3 })));
console.log(tesoros.size);

export {};
