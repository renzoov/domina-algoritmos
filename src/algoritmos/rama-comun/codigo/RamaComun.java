// @mostrar
record Nodo(int valor, Nodo izq, Nodo der) {}

Nodo comun(Nodo n, int a, int b) {
    if (n == null || n.valor() == a || n.valor() == b) return n; // nada, o uno de los dos
    Nodo izq = comun(n.izq(), a, b), der = comun(n.der(), a, b);
    if (izq != null && der != null) return n; // uno por cada lado: es este
    return izq != null ? izq : der; // lo que haya encontrado un lado
}
// @fin

void main() {
    var raiz = new Nodo(3, new Nodo(5, new Nodo(6, null, null), new Nodo(2, new Nodo(7, null, null), new Nodo(4, null, null))), new Nodo(1, new Nodo(0, null, null), new Nodo(8, null, null)));
    IO.println(comun(raiz, 7, 6).valor() + " " + comun(raiz, 5, 4).valor() + " " + comun(raiz, 7, 8).valor());
}
