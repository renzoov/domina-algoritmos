// @mostrar
const PAREJA: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

function equilibrado(texto: string): boolean {
  const pila: string[] = [];
  for (const c of texto) {
    if ('([{'.includes(c)) pila.push(c);
    else if (c in PAREJA) {
      if (pila.pop() !== PAREJA[c]) return false;
    }
  }
  return pila.length === 0;
}
// @fin

for (const texto of ['{[()]}', '([)]', '(()', 'f(a[0])']) {
  console.log(equilibrado(texto) ? 'si' : 'no');
}

export {};
