// @mostrar
function islas(mapa: string[], soloInteriores: boolean): number {
  const m = mapa.map((fila) => [...fila]); // una copia: se va a borrar
  const alto = m.length, ancho = m[0].length;
  const hunde = (f: number, c: number): void => {
    if (m[f]?.[c] !== '1') return;
    m[f][c] = '0';
    for (const [df, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) hunde(f + df, c + dc);
  };
  const casillas = m.flatMap((fila, f) => fila.map((_, c) => [f, c]));
  if (soloInteriores) {
    for (const [f, c] of casillas) { // primero, fuera las que tocan el borde
      if (f === 0 || c === 0 || f === alto - 1 || c === ancho - 1) hunde(f, c);
    }
  }
  let cuantas = 0;
  for (const [f, c] of casillas) {
    if (m[f][c] === '1') { // una que no se había visto
      cuantas++;
      hunde(f, c);
    }
  }
  return cuantas;
}
// @fin

const mapa = ['0000011', '0110001', '0100100', '0000100', '1000000'];
console.log(islas(mapa, false), islas(mapa, true));

export {};
