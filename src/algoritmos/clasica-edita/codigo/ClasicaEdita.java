// @mostrar
int cambios(String a, String b) {
    var t = new int[a.length() + 1][b.length() + 1];
    for (int f = 0; f <= a.length(); f++) {
        for (int c = 0; c <= b.length(); c++) {
            if (f == 0 || c == 0) t[f][c] = f + c; // los bordes: todo borrar o añadir
            else if (a.charAt(f - 1) == b.charAt(c - 1)) t[f][c] = t[f - 1][c - 1]; // iguales: gratis
            else t[f][c] = 1 + Math.min(t[f - 1][c - 1], Math.min(t[f - 1][c], t[f][c - 1])); // cambiar, borrar o añadir
        }
    }
    return t[a.length()][b.length()];
}
// @fin

void main() {
    IO.println(cambios("CASA", "CALLE"));
    IO.println(cambios("PATO", "GATOS"));
}
