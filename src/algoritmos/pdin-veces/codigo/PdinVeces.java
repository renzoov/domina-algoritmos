// @mostrar
long formas(String a, String b) {
    var t = new long[a.length() + 1][b.length() + 1]; // t[f][c]: c letras de b en f de a
    for (var fila : t) fila[0] = 1; // el texto vacío: tachándolo todo
    for (int f = 1; f <= a.length(); f++)
        for (int c = 1; c <= b.length(); c++) {
            t[f][c] = t[f - 1][c]; // se tacha la última letra de a
            if (a.charAt(f - 1) == b.charAt(c - 1)) t[f][c] += t[f - 1][c - 1]; // o se usa
        }
    return t[a.length()][b.length()];
}
// @fin

void main() {
    IO.println(formas("casasa", "casa"));
}
