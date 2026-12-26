// @mostrar
const CODIGO: Record<string, string> = { a: '0', n: '10', b: '11' };

const escribe = (texto: string): string => [...texto].map((c) => CODIGO[c]).join(''); // sin separadores

interface Nodo { letra?: string; ramas: Record<string, Nodo> }

function lee(bits: string): string {
  const raiz: Nodo = { ramas: {} }; // el árbol sale de los códigos
  for (const [letra, codigo] of Object.entries(CODIGO)) {
    let n = raiz;
    for (const b of codigo) n = n.ramas[b] ??= { ramas: {} };
    n.letra = letra; // la hoja guarda la letra
  }
  const sale: string[] = [];
  let n = raiz;
  for (const b of bits) {
    n = n.ramas[b]; // se baja una rama por bit
    if (n.letra) { // hoja: una letra, y vuelta a la raíz
      sale.push(n.letra);
      n = raiz;
    }
  }
  return sale.join('');
}
// @fin

const bits = escribe('banana');
console.log(bits);
console.log(lee(bits));

export {};
