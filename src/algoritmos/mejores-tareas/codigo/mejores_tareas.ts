// @mostrar
function turnos(tareas: string, descanso: number): number {
  const veces = new Map<string, number>();
  for (const t of tareas) veces.set(t, (veces.get(t) ?? 0) + 1);
  const mas = Math.max(...veces.values());
  const empatadas = [...veces.values()].filter((v) => v === mas).length; // cuántas se repiten tanto como la que más
  const marco = (mas - 1) * (descanso + 1) + empatadas; // bloques enteros, y el último
  return Math.max(marco, tareas.length); // si sobran tareas, no hay pausas
}
// @fin

console.log(turnos('AAABBC', 2), turnos('AAABBBCDE', 2));

export {};
