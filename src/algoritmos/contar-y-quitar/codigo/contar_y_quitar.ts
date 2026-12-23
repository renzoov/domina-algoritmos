// @mostrar
function contar(palabras: string[]): Map<string, number> {
  const veces = new Map<string, number>();
  for (const p of palabras) {
    veces.set(p, (veces.get(p) ?? 0) + 1);
  }
  return veces;
}

function sinRepetir(palabras: string[]): string[] {
  const vistas = new Set<string>();
  const resultado: string[] = [];
  for (const p of palabras) {
    if (!vistas.has(p)) {
      vistas.add(p);
      resultado.push(p);
    }
  }
  return resultado;
}
// @fin

const palabras = 'sol mar sol luz mar sol'.split(' ');
console.log(contar(palabras).get('sol'));
console.log(sinRepetir(palabras).join(' '));

export {};
