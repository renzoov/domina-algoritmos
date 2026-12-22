// Ejecuta el código del alumno en un worker, para poder detenerlo si no termina.
export interface Resultado { salida: string; error?: string; valores?: unknown[] }
export interface Pruebas { funcion: string; casos: unknown[][] }
const LIMITE = 5000;
let trabajador: Worker | undefined;
let cola: Promise<unknown> = Promise.resolve();

export function ejecuta(lenguaje: string, codigo: string, pruebas: Pruebas | undefined, avisa: (t: string) => void): Promise<Resultado> {
  // De uno en uno: el worker es el mismo para toda la página
  const r = cola.then(() => lanza(lenguaje, codigo, pruebas, avisa));
  cola = r.catch(() => {});
  return r;
}

function lanza(lenguaje: string, codigo: string, pruebas: Pruebas | undefined, avisa: (t: string) => void) {
  return new Promise<Resultado>((bien, mal) => {
    const w = (trabajador ??= new Worker(new URL('./ejecutor.worker.ts', import.meta.url), { type: 'module' }));
    let reloj = 0;
    const suelta = () => { clearTimeout(reloj); w.onmessage = w.onerror = null; };
    const mata = () => { suelta(); w.terminate(); trabajador = undefined; };
    w.onmessage = ({ data }) => {
      if (data.tipo === 'cargando') avisa('Preparando Python: la primera vez se descargan unos 6 MB…');
      else if (data.tipo === 'empieza') {
        avisa('Ejecutando…');
        reloj = window.setTimeout(() => { mata(); bien({ salida: '', error: 'Lo detuvimos: lleva más de 5 segundos. ¿Hay un ciclo que no termina?' }); }, LIMITE);
      } else if (data.tipo === 'fallo') { mata(); mal(new Error(data.error)); }
      else { suelta(); bien(data.resultado); }
    };
    w.onerror = (e) => { mata(); mal(new Error(e.message)); };
    w.postMessage({ lenguaje, codigo, pruebas });
  });
}
