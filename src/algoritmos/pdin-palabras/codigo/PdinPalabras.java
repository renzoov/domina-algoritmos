// @mostrar
String separar(String texto, Set<String> palabras) {
    int n = texto.length();
    var desde = new int[n + 1]; // desde[i]: dónde empieza la última palabra de los i primeros
    for (int i = 1; i <= n; i++) {
        desde[i] = -1; // de momento, no se puede
        for (int j = 0; j < i && desde[i] < 0; j++)
            if (desde[j] >= 0 && palabras.contains(texto.substring(j, i))) desde[i] = j;
    }
    if (desde[n] < 0) return null;
    var sale = new LinkedList<String>();
    for (int i = n; i > 0; i = desde[i]) sale.addFirst(texto.substring(desde[i], i)); // de atrás hacia delante
    return String.join(" ", sale);
}
// @fin

void main() {
    IO.println(separar("panaltos", Set.of("pan", "panal", "al", "altos")));
}
