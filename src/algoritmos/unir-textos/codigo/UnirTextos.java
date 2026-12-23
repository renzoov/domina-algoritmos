// @mostrar
String unir(String[] palabras, String separador) {
    StringBuilder texto = new StringBuilder();
    for (int i = 0; i < palabras.length; i++) {
        if (i > 0) texto.append(separador);
        texto.append(palabras[i]);
    }
    return texto.toString();
}
// @fin

void main() {
    IO.println(unir(new String[] {"sol", "mar", "luz"}, "-"));
    IO.println(unir(new String[] {"pan"}, "-"));
    IO.println(unir(new String[] {}, "-").length());
}
