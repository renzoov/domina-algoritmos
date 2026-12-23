// Muestra láminas paso a paso, con los controles de src/components/graficos/Laminas.astro.
import type { Lamina } from '../graficos/base';

/** «genera» devuelve las láminas, o un texto con el aviso si los datos no valen. Devuelve la función que vuelve a empezar. */
export function laminas(id: string, genera: (caja: HTMLElement) => Lamina[] | string): () => void {
  const caja = document.querySelector<HTMLElement>(`[data-laminas="${id}"]`)!;
  const $ = <T extends HTMLElement>(s: string) => caja.querySelector<T>(s)!;
  const dibujo = $('[data-dibujo]'), frase = $('[data-frase]'), cuenta = $('[data-cuenta]');
  const ant = $<HTMLButtonElement>('[data-ant]'), sig = $<HTMLButtonElement>('[data-sig]'), auto = $<HTMLButtonElement>('[data-auto]');
  let todas: Lamina[] = [], n = 0, reloj = 0;
  const para = () => { clearInterval(reloj); reloj = 0; };
  function pinta() {
    dibujo.innerHTML = todas[n].html;
    frase.textContent = todas[n].frase;
    cuenta.textContent = `Paso ${n + 1} de ${todas.length}`;
    ant.disabled = n === 0;
    sig.disabled = n === todas.length - 1;
    if (sig.disabled) para();
    auto.textContent = reloj ? 'Pausar' : sig.disabled ? 'Otra vez' : 'Reproducir';
  }
  const ve = (k: number) => { if (k >= 0 && k < todas.length) { n = k; pinta(); } };
  function empieza() {
    para();
    const r = genera(caja);
    if (typeof r === 'string') { frase.textContent = r; return; }
    todas = r;
    ve(0);
  }
  ant.onclick = () => { para(); ve(n - 1); };
  sig.onclick = () => { para(); ve(n + 1); };
  auto.onclick = () => {
    if (reloj) para();
    else { if (n === todas.length - 1) n = 0; reloj = window.setInterval(() => ve(n + 1), 2600); }
    pinta();
  };
  empieza();
  return empieza;
}
