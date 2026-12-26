// @mostrar
function pasos(n: number): number { // el texto son n letras a, sin ninguna b
  let cuenta = 0;
  const grupo = (i: number): void => { // un a+ que empieza en i
    for (let fin = n; fin > i; fin--) { // primero, todo lo que pueda; después, una menos
      cuenta++;
      grupo(fin); // otra vuelta del + de fuera; la b nunca aparece
    }
  };
  grupo(0);
  return cuenta;
}
// @fin

for (const n of [5, 10, 20]) console.log(pasos(n));

export {};
