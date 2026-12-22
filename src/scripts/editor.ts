// CodeMirror con los colores de la web.
import { basicSetup, EditorView } from 'codemirror';
import { Compartment, Prec } from '@codemirror/state';
import { keymap } from '@codemirror/view';
import { HighlightStyle, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { tags as t } from '@lezer/highlight';

const colores = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.operatorKeyword, t.definitionKeyword, t.bool, t.null], color: 'var(--c-clave)' },
  { tag: [t.string, t.special(t.string)], color: 'var(--c-texto)' },
  { tag: t.number, color: 'var(--c-numero)' },
  { tag: t.comment, color: '#c9c2d6' },
  { tag: [t.typeName, t.className], color: 'var(--c-tipo)' },
  { tag: [t.function(t.variableName), t.function(t.definition(t.variableName)), t.function(t.propertyName)], color: 'var(--c-funcion)' },
]);
const tema = EditorView.theme({
  '&': { fontSize: '.92rem', color: '#fff' },
  '&.cm-focused': { outline: '2px solid var(--lima)' },
  '.cm-scroller': { fontFamily: 'var(--mono)', lineHeight: '1.65', maxHeight: '480px' },
  '.cm-gutters': { background: 'transparent', color: '#b8b0c8', border: '0' },
  '.cm-activeLine, .cm-activeLineGutter': { background: 'rgba(255,255,255,.05)' },
  '.cm-cursor': { borderLeftColor: 'var(--lima)' },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': { background: 'rgba(165,80,255,.45) !important' },
  '.cm-tooltip': { background: '#16131c', color: '#fff', border: '1px solid var(--borde)' },
}, { dark: true });

export interface Editor { lee(): string; pon(codigo: string, lenguaje: string): void; enfoca(): void }
export function creaEditor(donde: HTMLElement, ejecutar: () => void): Editor {
  const idioma = new Compartment();
  const de = (l: string) => (l === 'python' ? [python(), indentUnit.of('    ')] : [javascript({ typescript: l === 'typescript' }), indentUnit.of('  ')]);
  const vista = new EditorView({
    parent: donde,
    extensions: [
      Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => { ejecutar(); return true; } }])),
      basicSetup, idioma.of([]), syntaxHighlighting(colores), tema, EditorView.contentAttributes.of({ 'aria-label': 'Editor de código' }),
    ],
  });
  return {
    lee: () => vista.state.doc.toString(),
    pon: (codigo, l) => vista.dispatch({ changes: { from: 0, to: vista.state.doc.length, insert: codigo }, effects: idioma.reconfigure(de(l)) }),
    enfoca: () => vista.focus(),
  };
}
