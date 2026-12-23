import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'numero', plantilla: 'def numero(ip):\n    # Una dirección como "192.168.1.10" son cuatro bytes. Júntalos en un solo número: el primero es el de más peso. Nunca es negativo\n    return -1\n' },
    javascript: { funcion: 'numero', plantilla: 'function numero(ip) {\n  // Una dirección como "192.168.1.10" son cuatro bytes. Júntalos en un solo número: el primero es el de más peso. Nunca es negativo\n  return -1;\n}\n' },
    typescript: { funcion: 'numero', plantilla: 'function numero(ip: string): number {\n  // Una dirección como "192.168.1.10" son cuatro bytes. Júntalos en un solo número: el primero es el de más peso. Nunca es negativo\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Pequeña", argumentos: ["0.0.1.2"], espera: 258 },
    { nombre: "De casa", argumentos: ["10.0.0.1"], espera: 167772161 },
    { nombre: "Pasa de 2³¹", argumentos: ["192.168.1.10"], espera: 3232235786 },
    { nombre: "La mayor", argumentos: ["255.255.255.255"], espera: 4294967295 },
  ],
  solucion: `function numero(ip) { return ip.split('.').reduce((a, b) => a * 256 + Number(b), 0); }`,
} satisfies Ejercicio;
