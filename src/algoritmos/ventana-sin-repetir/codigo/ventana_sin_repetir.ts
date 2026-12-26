// @mostrar
function sinRepetir(t: string): string {
  const ultima = new Map<string, number>(); // dónde salió cada letra por última vez
  let izq = 0, desde = 0, largo = 0;
  for (let der = 0; der < t.length; der++) {
    const antes = ultima.get(t[der]) ?? -1;
    if (antes >= izq) izq = antes + 1; // ya está dentro: de un salto, justo detrás
    ultima.set(t[der], der);
    if (der - izq + 1 > largo) [desde, largo] = [izq, der - izq + 1];
  }
  return t.slice(desde, desde + largo);
}
// @fin

console.log(sinRepetir('casablanca'));

export {};
