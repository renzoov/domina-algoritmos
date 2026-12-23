// @mostrar
int comparar(String a, String b) {
    int corto = Math.min(a.length(), b.length());
    for (int i = 0; i < corto; i++) {
        if (a.charAt(i) != b.charAt(i)) {
            return a.charAt(i) < b.charAt(i) ? -1 : 1;
        }
    }
    if (a.length() == b.length()) return 0;
    return a.length() < b.length() ? -1 : 1;
}
// @fin

void main() {
    IO.println(comparar("casa", "casco") + " " + comparar("soldado", "sol") + " " + comparar("luz", "luz") + " " + comparar("10", "9"));
}
