// @mostrar
function grupos(cosas: string[]): string[] {
  const todos: string[] = [];
  for (let g = 0; g < 1 << cosas.length; g++) { // de 0 a 2^n - 1
    const dentro = cosas.filter((_, k) => (g >> k) & 1);
    todos.push(dentro.join('+') || 'nada');
  }
  return todos;
}
// @fin

const xs = ['pan', 'uva', 'sal'];
console.log(grupos(xs).join(' '));

export {};
