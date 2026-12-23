// @mostrar
List<String> ordenes(String[] letras) {
    var hallados = new ArrayList<String>();
    probar(letras, new boolean[letras.length], new ArrayList<>(), hallados);
    return hallados;
}

void probar(String[] letras, boolean[] usada, List<String> orden, List<String> hallados) {
    if (orden.size() == letras.length) {
        hallados.add(String.join("", orden));
        return;
    }
    for (int i = 0; i < letras.length; i++) {
        if (usada[i]) continue; // ya está puesta
        usada[i] = true; // elegir
        orden.add(letras[i]);
        probar(letras, usada, orden, hallados); // seguir
        orden.removeLast(); // deshacer las dos cosas
        usada[i] = false;
    }
}
// @fin

void main() {
    var xs = new String[]{"A", "B", "C"};
    IO.println(String.join(" ", ordenes(xs)));
}
