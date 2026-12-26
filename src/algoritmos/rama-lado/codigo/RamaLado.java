// @mostrar
record Nodo(int valor, Nodo izq, Nodo der) {}

List<Integer> desdeLaDerecha(Nodo raiz) {
    var sale = new ArrayList<Integer>();
    var nivel = raiz == null ? List.<Nodo>of() : List.of(raiz);
    while (!nivel.isEmpty()) {
        sale.add(nivel.getLast().valor()); // el último del nivel tapa a los demás
        nivel = nivel.stream().flatMap(n -> Stream.of(n.izq(), n.der())).filter(Objects::nonNull).toList();
    }
    return sale;
}
// @fin

void main() {
    IO.println(String.join(" ", desdeLaDerecha(new Nodo(1, new Nodo(2, null, new Nodo(5, new Nodo(6, null, null), null)), new Nodo(3, null, null))).stream().map(String::valueOf).toList()));
}
