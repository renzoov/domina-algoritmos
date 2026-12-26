// @mostrar
type Suceso = [maquina: string, que: 'algo' | 'envia' | 'recibe', mensaje?: string];

function horas(sucesos: Suceso[]): number[] {
  const reloj: Record<string, number> = {}, enViaje: Record<string, number> = {};
  return sucesos.map(([maquina, que, mensaje = '']) => {
    let antes = reloj[maquina] ?? 0;
    if (que === 'recibe') antes = Math.max(antes, enViaje[mensaje]); // nunca antes de que lo enviaran
    reloj[maquina] = antes + 1;
    if (que === 'envia') enViaje[mensaje] = reloj[maquina]; // la hora viaja con el mensaje
    return reloj[maquina];
  });
}
// @fin

console.log(horas([['A', 'algo'], ['A', 'envia', 'm1'], ['B', 'algo'], ['B', 'recibe', 'm1'],
  ['C', 'algo'], ['B', 'envia', 'm2'], ['C', 'recibe', 'm2']]).join(' '));

export {};
