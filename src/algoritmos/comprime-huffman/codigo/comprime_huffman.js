// @mostrar
const CODIGO = { a: '0', n: '10', b: '11' };

const escribe = (texto) => [...texto].map((c) => CODIGO[c]).join(''); // sin separadores

function lee(bits) {
  const raiz = {}; // el árbol sale de los códigos
  for (const [letra, codigo] of Object.entries(CODIGO)) {
    let n = raiz;
    for (const b of codigo.slice(0, -1)) n = n[b] ??= {};
    n[codigo.at(-1)] = letra; // la hoja guarda la letra
  }
  const sale = [];
  let n = raiz;
  for (const b of bits) {
    n = n[b]; // se baja una rama por bit
    if (typeof n === 'string') { // hoja: una letra, y vuelta a la raíz
      sale.push(n);
      n = raiz;
    }
  }
  return sale.join('');
}
// @fin

const bits = escribe('banana');
console.log(bits);
console.log(lee(bits));
