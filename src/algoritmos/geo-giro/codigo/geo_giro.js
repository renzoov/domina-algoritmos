// @mostrar
function giro([ax, ay], [bx, by], [cx, cy]) {
  const cruz = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  if (cruz > 0) return 'izquierda';
  return cruz < 0 ? 'derecha' : 'recto';
}
// @fin

console.log(giro([0, 0], [4, 1], [5, 4]), giro([0, 0], [4, 1], [6, 0]), giro([0, 0], [2, 1], [6, 3]));
