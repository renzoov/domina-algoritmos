// @mostrar
int[] tabla(String p) {
    var b = new int[p.length()]; // b[i]: el borde más largo de p[0..i]
    for (int i = 1, k = 0; i < p.length(); i++) {
        while (k > 0 && p.charAt(i) != p.charAt(k)) k = b[k - 1]; // no sigue: se prueba un borde más corto
        if (p.charAt(i) == p.charAt(k)) k++;
        b[i] = k;
    }
    return b;
}

List<Integer> buscar(String texto, String p) {
    var b = tabla(p);
    var donde = new ArrayList<Integer>();
    int k = 0; // cuántas letras del patrón ya coinciden
    for (int i = 0; i < texto.length(); i++) { // i nunca retrocede
        while (k > 0 && texto.charAt(i) != p.charAt(k)) k = b[k - 1];
        if (texto.charAt(i) == p.charAt(k)) k++;
        if (k == p.length()) {
            donde.add(i - k + 1);
            k = b[k - 1]; // se sigue buscando
        }
    }
    return donde;
}
// @fin

void main() {
    var piezas = new ArrayList<String>();
    for (int x : tabla("ABABC")) piezas.add("" + x);
    IO.println(String.join(" ", piezas));
    for (int i : buscar("ABABABC", "ABABC")) IO.println(i);
}
