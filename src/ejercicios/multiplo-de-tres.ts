import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'multiplo_de_tres', plantilla: 'def multiplo_de_tres(bits):\n    # Lee el número binario bit a bit, de izquierda a derecha, con tres estados: el resto al dividir entre 3. ¿Es múltiplo?\n    return None\n' },
    javascript: { funcion: 'multiploDeTres', plantilla: 'function multiploDeTres(bits) {\n  // Lee el número binario bit a bit, de izquierda a derecha, con tres estados: el resto al dividir entre 3. ¿Es múltiplo?\n  return null;\n}\n' },
    typescript: { funcion: 'multiploDeTres', plantilla: 'function multiploDeTres(bits: string): boolean {\n  // Lee el número binario bit a bit, de izquierda a derecha, con tres estados: el resto al dividir entre 3. ¿Es múltiplo?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Seis", argumentos: ["110"], espera: true },
    { nombre: "Cinco", argumentos: ["101"], espera: false },
    { nombre: "Cero", argumentos: ["0"], espera: true },
    { nombre: "Uno larguísimo", argumentos: ["110110110110110110110110110110110110110110110110110110110110110110"], espera: true },
    { nombre: "El mismo, más uno", argumentos: ["110110110110110110110110110110110110110110110110110110110110110111"], espera: false },
  ],
  solucion: `function multiploDeTres(b) { let r = 0; for (const c of b) r = (r * 2 + Number(c)) % 3; return r === 0; }`,
} satisfies Ejercicio;
