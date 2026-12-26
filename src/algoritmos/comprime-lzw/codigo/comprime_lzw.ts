// @mostrar
function comprime(t: string, letras: string): number[] {
  const dic = new Map([...letras].map((c, i): [string, number] => [c, i])), sale: number[] = [];
  let w = '';
  for (const c of t) {
    if (dic.has(w + c)) w += c; // se alarga mientras se conozca
    else {
      sale.push(dic.get(w)!);
      dic.set(w + c, dic.size); // entrada nueva: lo conocido y una letra más
      w = c;
    }
  }
  if (w) sale.push(dic.get(w)!);
  return sale;
}

function descomprime([primero, ...resto]: number[], letras: string): string {
  const dic = [...letras];
  let w = dic[primero], sale = w;
  for (const k of resto) {
    const e = dic[k] ?? w + w[0]; // el código que aún se está creando
    sale += e;
    dic.push(w + e[0]); // la misma entrada que creó el otro
    w = e;
  }
  return sale;
}
// @fin

const c = comprime('ABABABA', 'AB');
console.log(c.join(' '));
console.log(descomprime(c, 'AB'));

export {};
