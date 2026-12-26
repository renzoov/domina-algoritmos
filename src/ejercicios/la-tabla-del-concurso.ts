import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tabla', plantilla: 'def tabla(envios):\n    # Cada envío: equipo, problema, minuto y si acertó. Devuelve [equipo, resueltos, castigo], del primero al último.\n    return []\n' },
    javascript: { funcion: 'tabla', plantilla: 'function tabla(envios) {\n  // Cada envío: equipo, problema, minuto y si acertó. Devuelve [equipo, resueltos, castigo], del primero al último.\n  return [];\n}\n' },
    typescript: { funcion: 'tabla', plantilla: 'function tabla(envios: [string, string, number, boolean][]): [string, number, number][] {\n  // Cada envío: equipo, problema, minuto y si acertó. Devuelve [equipo, resueltos, castigo], del primero al último.\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "un fallo antes de acertar", argumentos: [[["Lima","A",10,false],["Quito","A",25,true],["Lima","A",30,true]]], espera: [["Quito",1,25],["Lima",1,50]] },
    { nombre: "fallar sin resolver no castiga", argumentos: [[["Lima","A",10,true],["Lima","B",20,false],["Lima","B",40,false]]], espera: [["Lima",1,10]] },
    { nombre: "más resueltos gana aunque tarde", argumentos: [[["Quito","A",5,true],["Lima","A",100,true],["Lima","B",150,true]]], espera: [["Lima",2,250],["Quito",1,5]] },
    { nombre: "lo que llega después de acertar no cuenta", argumentos: [[["Lima","A",10,true],["Lima","A",12,false],["Lima","A",15,true]]], espera: [["Lima",1,10]] },
    { nombre: "empate, por orden alfabético", argumentos: [[["Quito","A",9,true],["Cusco","B",9,true]]], espera: [["Cusco",1,9],["Quito",1,9]] },
  ],
  solucion: `function tabla(envios) { const m = {}, fallos = {}, hecho = {}; for (const [e, p, t, ok] of envios) { m[e] = m[e] || [e, 0, 0]; const k = e + '|' + p; if (hecho[k]) continue; if (!ok) fallos[k] = (fallos[k] || 0) + 1; else { hecho[k] = true; m[e][1]++; m[e][2] += t + 20 * (fallos[k] || 0); } } return Object.values(m).sort((a, b) => b[1] - a[1] || a[2] - b[2] || (a[0] < b[0] ? -1 : 1)); }`,
} satisfies Ejercicio;
