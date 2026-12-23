// @mostrar
List<Integer> divisores(int n) {
    var pequenos = new ArrayList<Integer>();
    var grandes = new ArrayList<Integer>();
    for (int d = 1; (long) d * d <= n; d++) { // hasta la raíz
        if (n % d != 0) continue;
        pequenos.add(d);
        if (d * d != n) grandes.addFirst(n / d); // la raíz, una sola vez
    }
    pequenos.addAll(grandes);
    return pequenos;
}
// @fin

void main() {
    IO.println(divisores(36).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
