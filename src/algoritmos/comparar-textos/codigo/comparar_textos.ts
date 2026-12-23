// @mostrar
function comparar(a: string, b: string): number {
  const corto = Math.min(a.length, b.length);
  for (let i = 0; i < corto; i++) {
    if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
  }
  if (a.length === b.length) return 0;
  return a.length < b.length ? -1 : 1;
}
// @fin

console.log(comparar('casa', 'casco'), comparar('soldado', 'sol'), comparar('luz', 'luz'), comparar('10', '9'));

export {};
