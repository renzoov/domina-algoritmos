// @mostrar
function asigna(costo: number[][]): number[] {
  const n = costo.length, dueno: number[] = new Array(n).fill(-1);
  for (let nueva = 0; nueva < n; nueva++) { // llega una persona
    const sube = [...costo[nueva]]; // lo que sube el total si se ocupa cada tarea
    const viene: number[] = new Array(n).fill(-1);
    for (let cambia = true; cambia; ) { // Bellman-Ford
      cambia = false;
      for (let t = 0; t < n; t++) {
        if (dueno[t] === -1) continue;
        const p = dueno[t]; // ¿y si p deja la t y pasa a la u?
        for (let u = 0; u < n; u++) {
          const total = sube[t] - costo[p][t] + costo[p][u];
          if (total < sube[u]) {
            sube[u] = total;
            viene[u] = t;
            cambia = true;
          }
        }
      }
    }
    let t = -1; // la tarea libre que menos sube
    for (let u = 0; u < n; u++) if (dueno[u] === -1 && (t < 0 || sube[u] < sube[t])) t = u;
    for (; viene[t] !== -1; t = viene[t]) dueno[t] = dueno[viene[t]]; // se hacen los cambios
    dueno[t] = nueva;
  }
  return dueno;
}
// @fin

const g = [[1, 2, 6], [2, 6, 7], [5, 4, 6]];
console.log(asigna(g).join(' '));

export {};
