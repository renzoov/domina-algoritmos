import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'descifra', plantilla: 'def descifra(p, q, e, cifrado):\n    # Un mensaje m se cifró así: m elevado a e, módulo p × q. La clave d es el inverso de e módulo (p − 1) × (q − 1). El mensaje es el cifrado elevado a d, módulo p × q\n    return -1\n' },
    javascript: { funcion: 'descifra', plantilla: 'function descifra(p, q, e, cifrado) {\n  // Un mensaje m se cifró así: m elevado a e, módulo p × q. La clave d es el inverso de e módulo (p − 1) × (q − 1). El mensaje es el cifrado elevado a d, módulo p × q\n  return -1;\n}\n' },
    typescript: { funcion: 'descifra', plantilla: 'function descifra(p: number, q: number, e: number, cifrado: number): number {\n  // Un mensaje m se cifró así: m elevado a e, módulo p × q. La clave d es el inverso de e módulo (p − 1) × (q − 1). El mensaje es el cifrado elevado a d, módulo p × q\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "El clásico", argumentos: [61, 53, 17, 2790], espera: 65 },
    { nombre: "Muy pequeño", argumentos: [3, 11, 7, 29], espera: 2 },
    { nombre: "El uno", argumentos: [5, 11, 3, 1], espera: 1 },
    { nombre: "Más grande", argumentos: [1009, 2003, 65537, 682704], espera: 123456 },
  ],
  solucion: `function descifra(p, q, e, c) { const n = p * q, f = (p - 1) * (q - 1); let r = f, r2 = e % f, t = 0, t2 = 1; while (r2) { const k = Math.floor(r / r2); [r, r2] = [r2, r - k * r2]; [t, t2] = [t2, t - k * t2]; } let d = (t + f) % f, m = 1; while (d > 0) { if (d % 2 === 1) m = m * c % n; c = c * c % n; d = Math.floor(d / 2); } return m; }`,
} satisfies Ejercicio;
