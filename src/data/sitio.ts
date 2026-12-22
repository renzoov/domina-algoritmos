// Direcciones y datos del sitio, en un solo lugar.
export const SITIO = 'https://domina-algoritmos.pages.dev';
export const REPO = 'https://github.com/renzoov/domina-algoritmos';
export const NOMBRE = 'domina-algoritmos';
export const LEMA = 'Punto por punto';
export const DESCRIPCION = 'Algoritmos y estructuras de datos en español, paso a paso y en 9 lenguajes. Gratis y sin cuentas.';
/** Página para elegir qué reportar (los formularios están en .github/ISSUE_TEMPLATE/) */
export const REPORTAR = `${REPO}/issues/new/choose`;

/** Abre el formulario «Error en una lección o ejercicio» con la página y el título ya completados */
export function reportarLeccion(ruta: string, titulo: string): string {
  const q = new URLSearchParams({ template: '1-error-leccion.yml', title: `[Lección] ${titulo}: `, pagina: `${SITIO}${ruta}` });
  return `${REPO}/issues/new?${q}`;
}
