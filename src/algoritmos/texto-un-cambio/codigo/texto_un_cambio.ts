// @mostrar
function unCambio(a: string, b: string): boolean {
  if (a.length > b.length) [a, b] = [b, a]; // a es la corta, o miden igual
  if (b.length - a.length > 1) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) continue;
    if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1); // se cambia la letra
    return a.slice(i) === b.slice(i + 1); // sobra una en la larga
  }
  return true; // iguales, o sobra la última
}
// @fin

for (const [a, b] of [['casa', 'caza'], ['sol', 'sola'], ['gato', 'pata'], ['luz', 'luz']]) {
  console.log(unCambio(a, b) ? 'si' : 'no');
}

export {};
