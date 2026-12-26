// Direcciones y datos del sitio, en un solo lugar.
export const SITIO = 'https://domina-algoritmos.pages.dev';
export const REPO = 'https://github.com/renzoov/domina-algoritmos';
export const NOMBRE = 'domina-algoritmos';
export const LEMA = 'Punto por punto';
export const DESCRIPCION = 'Algoritmos y estructuras de datos en español, paso a paso y en 8 lenguajes. Gratis y sin cuentas.';
/** El código que da Google Search Console para comprobar que la web es tuya (solo lo de content="…"). Vacío, no se pone nada */
export const GOOGLE: string = 'McwpwESwYo4q7OFdGEw4CE0jT2RRsDECF_Nkye1Trrs';
/** Páginas que no deben salir en Google: no dicen nada hasta que alguien las usa */
export const SIN_GOOGLE = ['/404', '/buscar', '/progreso'];
/** Página para elegir qué reportar (los formularios están en .github/ISSUE_TEMPLATE/) */
export const REPORTAR = `${REPO}/issues/new/choose`;

/** Abre el formulario «Error en una lección o ejercicio» con la página y el título ya completados */
export function reportarLeccion(ruta: string, titulo: string): string {
  const q = new URLSearchParams({ template: '1-error-leccion.yml', title: `[Lección] ${titulo}: `, pagina: `${SITIO}${ruta}` });
  return `${REPO}/issues/new?${q}`;
}

/** Las páginas que no son lecciones. Salen en la barra lateral y en el buscador */
export const PAGINAS = [
  { url: '/problemas', titulo: 'Problemas', que: 'Banco de 150 problemas con pistas, pruebas y repaso espaciado.' },
  { url: '/proyectos', titulo: 'Proyectos', que: 'Diez programas para construir paso a paso, con pruebas y en 8 lenguajes.' },
  { url: '/glosario', titulo: 'Diccionario', que: 'Cada término en una frase, con su lección.' },
  { url: '/costos', titulo: 'Tabla de costos', que: 'Cuánto cuestan las estructuras, los ordenamientos y los algoritmos de grafos.' },
  { url: '/progreso', titulo: 'Mi progreso', que: 'Tus lecciones, problemas y repasos, con copia de seguridad.' },
  { url: '/que-estructura', titulo: '¿Qué estructura me conviene?', que: 'Responde dos o tres preguntas y mira cuál usar y por qué.' },
  { url: '/laboratorio', titulo: 'Laboratorio', que: 'Dos algoritmos con los mismos datos, a la vez y paso a paso.' },
  { url: '/buscar', titulo: 'Buscar', que: 'Busca en lecciones, problemas y diccionario.' },
] as const;
