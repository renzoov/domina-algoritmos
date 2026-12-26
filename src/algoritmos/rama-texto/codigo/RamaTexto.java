// @mostrar
record Nodo(int valor, Nodo izq, Nodo der) {}

String escribe(Nodo n) {
    if (n == null) return "-"; // el hueco también se escribe
    return n.valor() + " " + escribe(n.izq()) + " " + escribe(n.der());
}

Nodo lee(Iterator<String> piezas) {
    var x = piezas.next();
    if (x.equals("-")) return null;
    return new Nodo(Integer.parseInt(x), lee(piezas), lee(piezas)); // primero la izquierda, después la derecha
}
// @fin

void main() {
    var texto = escribe(new Nodo(1, new Nodo(2, null, null), new Nodo(3, new Nodo(4, null, null), new Nodo(5, null, null))));
    IO.println(texto);
    IO.println(escribe(lee(List.of(texto.split(" ")).iterator())));
}
