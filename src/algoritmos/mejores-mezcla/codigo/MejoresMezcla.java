// @mostrar
record Cabeza(int valor, int lista, int pos) {}

List<Integer> mezclar(int[][] listas) {
    var cabezas = new PriorityQueue<Cabeza>(Comparator.comparingInt(Cabeza::valor));
    for (int l = 0; l < listas.length; l++)
        if (listas[l].length > 0) cabezas.add(new Cabeza(listas[l][0], l, 0));
    var sale = new ArrayList<Integer>();
    while (!cabezas.isEmpty()) {
        var c = cabezas.poll(); // la menor de todas
        sale.add(c.valor());
        int i = c.pos() + 1;
        if (i < listas[c.lista()].length) // la sustituye la siguiente de su lista
            cabezas.add(new Cabeza(listas[c.lista()][i], c.lista(), i));
    }
    return sale;
}
// @fin

void main() {
    IO.println(String.join(" ", mezclar(new int[][]{{1, 4, 9}, {2, 3, 8}, {5, 6, 7}}).stream().map(String::valueOf).toList()));
}
