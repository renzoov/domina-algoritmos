// @mostrar
List<Integer> buscar(String texto, String patron) {
    int n = texto.length(), m = patron.length();
    var donde = new ArrayList<Integer>();
    for (int i = 0; i + m <= n; i++) { // cada comienzo posible
        int j = 0;
        while (j < m && texto.charAt(i + j) == patron.charAt(j)) j++; // otra letra que coincide
        if (j == m) donde.add(i); // coincidieron todas
    }
    return donde;
}
// @fin

void main() {
    var piezas = new ArrayList<String>();
    for (int i : buscar("banana", "ana")) piezas.add("" + i);
    IO.println(String.join(" ", piezas));
}
