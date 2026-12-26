// @mostrar
type Estado = { letra: string; a: number | '-'; b: number | '-' };
type Trozo = { ini: number; fin: number };

function compila(posfija: string): Estado[] {
  const es: Estado[] = [], pila: Trozo[] = []; // cada estado: su letra y hasta dos salidas
  const nuevo = (letra = '-') => es.push({ letra, a: '-', b: '-' }) - 1;
  for (const c of posfija) {
    if (c === '.') { // una detrás de otra
      const y = pila.pop()!, x = pila.pop()!;
      es[x.fin].a = y.ini;
      pila.push({ ini: x.ini, fin: y.fin });
    } else if (c === '|') { // una u otra
      const y = pila.pop()!, x = pila.pop()!, ini = nuevo(), fin = nuevo();
      es[ini].a = x.ini;
      es[ini].b = y.ini;
      es[x.fin].a = es[y.fin].a = fin;
      pila.push({ ini, fin });
    } else if (c === '*') { // cero o más veces
      const x = pila.pop()!, ini = nuevo(), fin = nuevo();
      es[ini].a = x.ini;
      es[ini].b = fin;
      es[x.fin].a = ini; // la vuelta
      pila.push({ ini, fin });
    } else { // una letra
      const ini = nuevo(c), fin = nuevo();
      es[ini].a = fin;
      pila.push({ ini, fin });
    }
  }
  return es;
}
// @fin

compila('ab|*c.').forEach((e, i) => console.log(`${i} ${e.letra} ${e.a} ${e.b}`));

export {};
