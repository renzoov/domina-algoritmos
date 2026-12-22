// Los 9 lenguajes de la web, en el orden del selector.
export const LENGUAJES = [
  { id: 'python', nombre: 'Python', ext: '.py', shiki: 'python' },
  { id: 'javascript', nombre: 'JavaScript', ext: '.js', shiki: 'javascript' },
  { id: 'typescript', nombre: 'TypeScript', ext: '.ts', shiki: 'typescript' },
  { id: 'java', nombre: 'Java', ext: '.java', shiki: 'java' },
  { id: 'csharp', nombre: 'C#', ext: '.cs', shiki: 'csharp' },
  { id: 'go', nombre: 'Go', ext: '.go', shiki: 'go' },
  { id: 'rust', nombre: 'Rust', ext: '.rs', shiki: 'rust' },
  { id: 'cpp', nombre: 'C++', ext: '.cpp', shiki: 'cpp' },
  { id: 'php', nombre: 'PHP', ext: '.php', shiki: 'php' },
] as const;
export type Lenguaje = (typeof LENGUAJES)[number]['id'];
/** Los que se ejecutan dentro de la página */
export const EN_LA_PAGINA: readonly Lenguaje[] = ['python', 'javascript', 'typescript'];
