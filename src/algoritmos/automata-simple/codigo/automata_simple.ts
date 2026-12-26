// @mostrar
const SIGUE: Record<string, Record<string, string>> = {
  inicio: { signo: 'signo', cifra: 'numero' },
  signo: { cifra: 'numero' },
  numero: { cifra: 'numero' },
};

const tipo = (c: string) => (c >= '0' && c <= '9' ? 'cifra' : c === '+' || c === '-' ? 'signo' : 'otro');

function acepta(texto: string): boolean {
  let estado = 'inicio';
  for (const c of texto) {
    estado = SIGUE[estado][tipo(c)]; // una letra, una flecha
    if (!estado) return false; // no hay flecha: rechazado
  }
  return estado === 'numero'; // ¿acaba en un estado final?
}
// @fin

for (const t of ['-42', '4-2', '-']) console.log(acepta(t) ? 'si' : 'no');

export {};
