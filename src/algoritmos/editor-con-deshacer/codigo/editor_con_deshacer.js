// @mostrar
class Editor {
  texto = '';
  anteriores = [];
  siguientes = [];

  escribir(algo) {
    this.anteriores.push(this.texto);
    this.siguientes = [];
    this.texto += algo;
  }

  deshacer() {
    if (this.anteriores.length === 0) return;
    this.siguientes.push(this.texto);
    this.texto = this.anteriores.pop();
  }

  rehacer() {
    if (this.siguientes.length === 0) return;
    this.anteriores.push(this.texto);
    this.texto = this.siguientes.pop();
  }
}
// @fin

const editor = new Editor();
editor.escribir('sol');
editor.escribir(' y mar');
editor.deshacer();
console.log(editor.texto);
editor.rehacer();
console.log(editor.texto);
editor.deshacer();
editor.escribir(' y luz');
editor.rehacer();
console.log(editor.texto);
