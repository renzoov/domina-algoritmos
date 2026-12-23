// @mostrar
function bolsas(cosas: string[]): string[] {
  const halladas: string[] = [], bolsa: string[] = [];
  function decidir(k: number): void {
    if (k === cosas.length) { // todo decidido
      halladas.push(bolsa.join('+') || 'nada');
      return;
    }
    bolsa.push(cosas[k]); // sí lo llevo
    decidir(k + 1);
    bolsa.pop(); // deshacer
    decidir(k + 1); // no lo llevo
  }
  decidir(0);
  return halladas;
}
// @fin

const xs = ['pan', 'uva', 'sal'];
console.log(bolsas(xs).join(' '));

export {};
