// @mostrar
int comun(String a, String b) {
    var t = new int[a.length() + 1][b.length() + 1]; // t[f][c]: f letras de a, c de b
    for (int f = 1; f <= a.length(); f++) {
        for (int c = 1; c <= b.length(); c++) {
            if (a.charAt(f - 1) == b.charAt(c - 1)) {
                t[f][c] = t[f - 1][c - 1] + 1; // la misma letra: se aprovecha
            } else {
                t[f][c] = Math.max(t[f - 1][c], t[f][c - 1]); // se descarta una u otra
            }
        }
    }
    return t[a.length()][b.length()];
}
// @fin

void main() {
    IO.println(comun("GASTO", "GATOS"));
}
