// @mostrar
record Nodo(int valor, Nodo izq, Nodo der) {}

Nodo tramo(Iterator<Integer> raices, List<Integer> ino, int desde, int hasta) {
    if (desde == hasta) return null;
    int v = raices.next(); // la siguiente del preorden es la raíz
    int corte = ino.indexOf(v); // con muchos nodos, mejor un mapa
    return new Nodo(v, tramo(raices, ino, desde, corte), tramo(raices, ino, corte + 1, hasta));
}

Nodo construye(List<Integer> pre, List<Integer> ino) {
    return tramo(pre.iterator(), ino, 0, ino.size());
}

String postorden(Nodo n) {
    return n == null ? "" : postorden(n.izq()) + postorden(n.der()) + n.valor() + " ";
}
// @fin

void main() {
    IO.println(postorden(construye(List.of(3, 9, 1, 2, 7), List.of(1, 9, 2, 3, 7))).strip());
}
