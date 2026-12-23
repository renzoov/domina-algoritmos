// Lo que comparten los gráficos por láminas.
export interface Lamina { html: string; frase: string }

export const LIMA = '#b6ff00', VIOLETA = '#a550ff', FUCSIA = '#ff2fa0', CELESTE = '#00d5ff', AMARILLO = '#ffd500';
export const svg = (caja: string, dentro: string, clase = '') => `<svg viewBox="${caja}" class="${clase}">${dentro}</svg>`;
export const celdas = (xs: { t: string | number; e?: string }[], clase = '') => `<div class="celdas ${clase}">${xs.map((x) => `<span data-e="${x.e ?? ''}">${x.t}</span>`).join('')}</div>`;
