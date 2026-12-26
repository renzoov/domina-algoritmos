// @mostrar
function dias(temperaturas: number[]): number[] {
  const espera: number[] = Array(temperaturas.length).fill(0);
  for (let i = temperaturas.length - 2; i >= 0; i--) { // de atrás hacia delante
    let j = i + 1;
    while (temperaturas[j] <= temperaturas[i] && espera[j]) j += espera[j]; // salta a uno más cálido que j
    if (temperaturas[j] > temperaturas[i]) espera[i] = j - i;
  }
  return espera;
}
// @fin

console.log(dias([20, 18, 19, 23, 21, 24]).join(' '));

export {};
