// @mostrar
function empareja(sabe: number[][], tareas: number): number[] {
  const dueno: number[] = new Array(tareas).fill(-1); // quién hace cada tarea
  const coloca = (persona: number, vistas: Set<number>): boolean => {
    for (const t of sabe[persona]) {
      if (vistas.has(t)) continue;
      vistas.add(t);
      if (dueno[t] === -1 || coloca(dueno[t], vistas)) { // libre, o quien la tiene puede cambiarse
        dueno[t] = persona;
        return true;
      }
    }
    return false;
  };
  for (const persona of sabe.keys()) coloca(persona, new Set());
  return dueno;
}
// @fin

const g = [[0, 1], [0], [1, 2, 3], [2]];
console.log(empareja(g, 4).join(' '));

export {};
