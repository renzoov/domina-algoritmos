// @mostrar
boolean unCambio(String a, String b) {
    if (a.length() > b.length()) return unCambio(b, a); // a es la corta, o miden igual
    if (b.length() - a.length() > 1) return false;
    for (int i = 0; i < a.length(); i++) {
        if (a.charAt(i) == b.charAt(i)) continue;
        if (a.length() == b.length()) return a.substring(i + 1).equals(b.substring(i + 1)); // se cambia la letra
        return a.substring(i).equals(b.substring(i + 1)); // sobra una en la larga
    }
    return true; // iguales, o sobra la última
}
// @fin

void main() {
    String[][] pares = {{"casa", "caza"}, {"sol", "sola"}, {"gato", "pata"}, {"luz", "luz"}};
    for (var p : pares) IO.println(unCambio(p[0], p[1]) ? "si" : "no");
}
