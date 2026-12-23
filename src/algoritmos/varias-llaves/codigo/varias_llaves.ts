// @mostrar
type Persona = { nombre: string; ciudad: string; edad: number };

function ordenar(gente: Persona[]): Persona[] {
  const texto = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
  // Si las ciudades empatan, texto da 0 y || pasa a la edad
  return gente.toSorted((a, b) => texto(a.ciudad, b.ciudad) || b.edad - a.edad);
}
// @fin

const gente = [
  { nombre: 'Eva', ciudad: 'Lima', edad: 30 },
  { nombre: 'Leo', ciudad: 'Cusco', edad: 25 },
  { nombre: 'Ana', ciudad: 'Lima', edad: 41 },
  { nombre: 'Sol', ciudad: 'Cusco', edad: 38 },
];
console.log(ordenar(gente).map((p) => p.nombre).join(' '));

export {};
