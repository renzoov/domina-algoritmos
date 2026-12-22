// Mueve los visualizadores de la página: pasos, reproducción, datos del alumno, teclado y enlace para compartir.
import type { Motor, Paso } from '../algoritmos/tipos';

const motores = import.meta.glob<Motor>('../algoritmos/*/motor.ts');
const ESPERA = 1500;

async function monta(caja: HTMLElement) {
  const motor = await motores[`../algoritmos/${caja.dataset.visualizador}/motor.ts`]();
  const $ = <T extends HTMLElement>(s: string) => caja.querySelector<T>(s)!;
  const compacto = 'compacto' in caja.dataset;
  const lienzo = $('[data-lienzo]'), celdas = $('[data-celdas]'), punteros = $('[data-punteros]'), frase = $('[data-frase]');
  const barra = $<HTMLInputElement>('[data-barra]'), npaso = $('[data-npaso]'), boton = $('[data-reproducir]');
  const [atras, adelante] = [...caja.querySelectorAll<HTMLButtonElement>('[data-ir]')];
  const velocidad = caja.querySelector<HTMLSelectElement>('[data-velocidad]');
  const formulario = caja.querySelector<HTMLFormElement>('[data-datos]');
  const lineas = [...caja.querySelectorAll<HTMLElement>('.lin')];
  let campos: Record<string, string> = Object.fromEntries(motor.CAMPOS.map((c) => [c.nombre, c.valor]));
  let pasos: Paso[] = [], n = 0, reloj = 0;

  const lista = (dl: HTMLElement, datos: Record<string, unknown>) => dl.replaceChildren(...Object.entries(datos).map(([k, v]) => {
    const d = document.createElement('div'), t = document.createElement('dt'), x = document.createElement('dd');
    t.textContent = k; x.textContent = String(v ?? '–'); d.append(t, x); return d;
  }));

  function pinta() {
    const p = pasos[n];
    p.celdas.forEach((e, i) => { (celdas.children[i] as HTMLElement).dataset.e = e; });
    // Varios punteros en la misma posición se apilan
    const filas = new Map<number, number>();
    const vivos = new Set(Object.keys(p.punteros));
    punteros.querySelectorAll<HTMLElement>('.puntero').forEach((e) => { if (!vivos.has(e.dataset.p!)) e.remove(); });
    for (const [nombre, i] of Object.entries(p.punteros)) {
      let e = punteros.querySelector<HTMLElement>(`[data-p="${nombre}"]`);
      if (!e) { e = document.createElement('span'); e.className = 'puntero'; e.dataset.p = nombre; e.textContent = nombre; }
      const fila = filas.get(i) ?? 0;
      filas.set(i, fila + 1);
      e.style.setProperty('--i', String(i));
      e.style.setProperty('--fila', String(fila));
      if (!e.isConnected) punteros.append(e);
    }
    frase.textContent = p.frase;
    lista($('[data-variables]'), p.variables);
    lista($('[data-contadores]'), p.contadores);
    lineas.forEach((l) => l.classList.toggle('viva', l.dataset.marca === p.marca));
    barra.max = String(pasos.length - 1);
    barra.value = String(n);
    npaso.textContent = `Paso ${n + 1} de ${pasos.length}`;
    atras.disabled = n === 0;
    adelante.disabled = n === pasos.length - 1;
  }
  const para = () => { clearTimeout(reloj); reloj = 0; boton.textContent = n === pasos.length - 1 ? 'Otra vez' : 'Reproducir'; };
  const va = (k: number) => { n = Math.max(0, Math.min(pasos.length - 1, k)); pinta(); };
  const irA = (k: number) => { va(k); para(); };
  const sigue = () => { reloj = window.setTimeout(() => { va(n + 1); if (n === pasos.length - 1) para(); else sigue(); }, ESPERA / Number(velocidad?.value ?? 1)); };
  const alterna = () => { if (reloj) { para(); return; } if (n === pasos.length - 1) va(0); boton.textContent = 'Pausar'; sigue(); };

  /** Carga unos datos. Si no son válidos lanza un error y deja lo que había */
  function carga(nuevos: Record<string, string>, paso = 0) {
    const { datos, aviso } = motor.leerDatos(nuevos);
    const valores = motor.valores(datos);
    campos = nuevos;
    pasos = [...motor.pasos(datos)];
    lienzo.style.setProperty('--n', String(valores.length));
    celdas.replaceChildren(...valores.map((v, i) => {
      const c = document.createElement('div'), a = document.createElement('span'), b = document.createElement('span');
      c.className = 'celda'; a.className = 'caja'; b.className = 'pos'; a.textContent = String(v); b.textContent = String(i); c.append(a, b); return c;
    }));
    punteros.replaceChildren();
    irA(paso);
    return aviso;
  }

  atras.onclick = () => irA(n - 1);
  adelante.onclick = () => irA(n + 1);
  boton.onclick = alterna;
  barra.oninput = () => irA(Number(barra.value));

  let inicial = 0;
  if (formulario) {
    const aviso = $('[data-aviso]');
    const di = (t: string, error = false) => { aviso.textContent = t; aviso.classList.toggle('error', error); };
    const escribe = (c: Record<string, string>) => { for (const [k, v] of Object.entries(c)) { const i = formulario.elements.namedItem(k); if (i instanceof HTMLInputElement) i.value = v; } };
    const prueba = (c: Record<string, string>, paso = 0) => { try { di(carga(c, paso)); return true; } catch (e) { di((e as Error).message, true); return false; } };
    formulario.onsubmit = (e) => { e.preventDefault(); prueba(Object.fromEntries(motor.CAMPOS.map((c) => [c.nombre, String(new FormData(formulario).get(c.nombre) ?? '')]))); };
    $('[data-azar]').onclick = () => { const c = motor.alAzar(); escribe(c); prueba(c); };
    const casos = $<HTMLSelectElement>('[data-casos]');
    casos.onchange = () => { const c = motor.CASOS[Number(casos.value)]; if (casos.value && c) { escribe(c.campos); prueba(c.campos); } casos.value = ''; };
    $('[data-compartir]').onclick = async () => {
      const u = new URL(location.pathname, location.origin);
      for (const [k, v] of Object.entries(campos)) u.searchParams.set(k, v.replace(/[\s,;]+/g, ' ').trim());
      u.searchParams.set('paso', String(n + 1));
      u.hash = caja.id;
      try { await navigator.clipboard.writeText(u.href); di('Enlace copiado: abre estos datos en este mismo paso.'); } catch { di(`Copia este enlace: ${u.href}`); }
    };
    // Enlace compartido: ?lista=…&objetivo=…&paso=…
    const q = new URLSearchParams(location.search);
    if (motor.CAMPOS.every((c) => q.has(c.nombre))) {
      const c = Object.fromEntries(motor.CAMPOS.map((x) => [x.nombre, q.get(x.nombre)!]));
      escribe(c);
      if (prueba(c, (Number(q.get('paso')) || 1) - 1)) inicial = -1;
    }
    // Flechas del teclado, solo si el visualizador está a la vista y no se está escribiendo
    let visible = false;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.2 }).observe(caja);
    window.addEventListener('keydown', (e) => {
      if (!visible || e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest('input, select, textarea, pre, [contenteditable]')) return;
      if (e.key === 'ArrowRight') irA(n + 1); else if (e.key === 'ArrowLeft') irA(n - 1); else return;
      e.preventDefault();
    });
  }
  if (inicial === 0 && !pasos.length) carga(campos);
  if (compacto && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); if (!reloj && n === 0) alterna(); } }, { threshold: 0.6 }).observe(caja);
  }
}
document.querySelectorAll<HTMLElement>('[data-visualizador]').forEach((c) => void monta(c));
