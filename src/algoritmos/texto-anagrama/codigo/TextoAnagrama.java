// @mostrar
boolean sonAnagramas(String a, String b) {
    if (a.length() != b.length()) return false;
    var veces = new int[26]; // un contador por letra, de la a a la z
    for (int i = 0; i < a.length(); i++) {
        veces[a.charAt(i) - 'a']++; // la primera suma
        veces[b.charAt(i) - 'a']--; // la segunda resta
    }
    for (int v : veces) if (v != 0) return false;
    return true; // todo compensado
}
// @fin

void main() {
    String[][] pares = {{"roma", "amor"}, {"masa", "sama"}, {"casa", "saca"}, {"casa", "cosa"}};
    for (var p : pares) IO.println(sonAnagramas(p[0], p[1]) ? "si" : "no");
}
