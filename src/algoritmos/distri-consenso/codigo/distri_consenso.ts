// @mostrar
const gana = (apuntes: number[], candidato: number): boolean => // cada uno vota solo a quien sabe tanto como él
  apuntes.filter((suyos) => apuntes[candidato] >= suyos).length > apuntes.length / 2; // más de la mitad

const definitivos = (apuntes: number[]): number => // los que ya tiene la mayoría
  [...apuntes].sort((a, b) => b - a)[Math.floor(apuntes.length / 2)];
// @fin

const apuntes = [5, 5, 4, 3, 3];
console.log([0, 4].map((c) => (gana(apuntes, c) ? 'si' : 'no')).join(' '));
console.log(definitivos(apuntes));

export {};
