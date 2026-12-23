// @mostrar
function empareja(sabe, tareas) {
  const dueno = new Array(tareas).fill(-1); // quién hace cada tarea
  const coloca = (persona, vistas) => {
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
