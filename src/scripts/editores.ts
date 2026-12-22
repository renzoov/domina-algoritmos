// Abre los editores de la página. CodeMirror y el ejecutor se descargan la primera vez que hacen falta.
import { AL_CAMBIAR_LENGUAJE, lenguajeActual } from './guardado';
import type { Resultado } from './ejecutor';

interface Prueba { nombre: string; argumentos: unknown[]; espera: unknown }
interface Datos { codigos: Record<string, string>; pruebas: Prueba[]; funciones: Record<string, string> }

function monta(caja: HTMLElement) {
  const { codigos, pruebas, funciones }: Datos = JSON.parse(caja.dataset.editor!);
  const $ = <T extends HTMLElement>(s: string) => caja.querySelector<T>(s)!;
  const salida = $('[data-salida]'), ejecutar = $<HTMLButtonElement>('[data-ejecutar]'), abrir = $<HTMLButtonElement>('[data-abrir]');
  const escrito: Record<string, string> = { ...codigos };
  let editor: import('./editor').Editor | undefined, lenguaje = '', turno = 0;

  const linea = (texto: string, clase = '') => { const s = document.createElement('div'); s.className = clase; s.textContent = texto; return s; };
  const ver = (v: unknown) => JSON.stringify(v) ?? 'nada';

  function muestra(r: Resultado) {
    const partes = r.salida ? [linea(r.salida.trimEnd())] : [];
    if (r.error) partes.push(linea(r.error, 'mal'));
    else if (r.valores) {
      const bien = pruebas.map((p, i) => ver(r.valores![i]) === ver(p.espera));
      pruebas.forEach((p, i) => partes.push(linea(bien[i] ? `✓ ${p.nombre}` : `✗ ${p.nombre}: con ${p.argumentos.map(ver).join(' y ')} esperábamos ${ver(p.espera)} y tu función devolvió ${ver(r.valores![i])}`, bien[i] ? 'bien' : 'mal')));
      partes.push(linea(bien.every(Boolean) ? '¡Lo lograste! Pasa todas las pruebas.' : `Pasan ${bien.filter(Boolean).length} de ${pruebas.length} pruebas.`));
    } else if (!r.salida) partes.push(linea('El programa terminó sin mostrar nada.'));
    salida.replaceChildren(...partes);
  }

  async function corre() {
    if (!editor || ejecutar.disabled) return;
    const mio = ++turno;
    ejecutar.disabled = true;
    try {
      const { ejecuta } = await import('./ejecutor');
      const r = await ejecuta(lenguaje, editor.lee(), pruebas.length ? { funcion: funciones[lenguaje], casos: pruebas.map((p) => p.argumentos) } : undefined, (t) => { if (mio === turno) salida.textContent = t; });
      if (mio === turno) muestra(r);
    } catch { if (mio === turno) salida.replaceChildren(linea('No se pudo cargar el ejecutor. Revisa tu conexión y prueba otra vez.', 'mal')); }
    ejecutar.disabled = false;
  }

  function cambia() {
    const l = lenguajeActual();
    if (!editor || l === lenguaje || !(l in codigos)) return;
    if (lenguaje) escrito[lenguaje] = editor.lee();
    lenguaje = l;
    editor.pon(escrito[l], l);
    turno++;
    salida.replaceChildren();
  }

  abrir.onclick = async () => {
    abrir.disabled = true;
    try {
      const { creaEditor } = await import('./editor');
      editor = creaEditor($('[data-zona]'), corre);
      cambia();
      $('[data-dentro]').hidden = false;
      abrir.hidden = true;
      editor.enfoca();
    } catch { abrir.disabled = false; abrir.textContent = 'No se pudo abrir: prueba otra vez'; }
  };
  ejecutar.onclick = corre;
  $('[data-reiniciar]').onclick = () => { turno++; editor?.pon(codigos[lenguaje], lenguaje); salida.replaceChildren(); };
  document.addEventListener(AL_CAMBIAR_LENGUAJE, cambia);
}
document.querySelectorAll<HTMLElement>('[data-editor]').forEach(monta);
