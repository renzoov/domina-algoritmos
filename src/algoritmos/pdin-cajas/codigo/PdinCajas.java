// @mostrar
record Caja(int ancho, int alto) {}

int cajas(List<Caja> medidas) {
    var orden = new ArrayList<>(medidas); // ancho igual: la más alta, antes
    orden.sort(Comparator.comparingInt(Caja::ancho).thenComparing(Comparator.comparingInt(Caja::alto).reversed()));
    var finales = new int[orden.size()]; // finales[k]: el menor alto que cierra una fila de k + 1
    int largo = 0;
    for (var c : orden) {
        int k = Arrays.binarySearch(finales, 0, largo, c.alto());
        if (k < 0) k = -k - 1; // no está: dónde iría
        finales[k] = c.alto(); // mejora un final, o alarga
        if (k == largo) largo++;
    }
    return largo;
}
// @fin

void main() {
    IO.println(cajas(List.of(new Caja(5, 4), new Caja(6, 4), new Caja(6, 7), new Caja(2, 3), new Caja(4, 8))));
}
