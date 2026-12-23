// @mostrar
class Editor {
    String texto = "";
    private final Deque<String> anteriores = new ArrayDeque<>();
    private final Deque<String> siguientes = new ArrayDeque<>();

    void escribir(String algo) {
        anteriores.push(texto);
        siguientes.clear();
        texto += algo;
    }

    void deshacer() {
        if (anteriores.isEmpty()) return;
        siguientes.push(texto);
        texto = anteriores.pop();
    }

    void rehacer() {
        if (siguientes.isEmpty()) return;
        anteriores.push(texto);
        texto = siguientes.pop();
    }
}
// @fin

void main() {
    Editor editor = new Editor();
    editor.escribir("sol");
    editor.escribir(" y mar");
    editor.deshacer();
    IO.println(editor.texto);
    editor.rehacer();
    IO.println(editor.texto);
    editor.deshacer();
    editor.escribir(" y luz");
    editor.rehacer();
    IO.println(editor.texto);
}
