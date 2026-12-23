// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

List<Integer> porNiveles(Nodo raiz) {
    var sale = new ArrayList<Integer>();
    var cola = new ArrayDeque<Nodo>();
    if (raiz != null) cola.add(raiz);
    while (!cola.isEmpty()) {
        Nodo n = cola.remove(); // el que lleva más tiempo
        sale.add(n.valor);
        if (n.izq != null) cola.add(n.izq);
        if (n.der != null) cola.add(n.der);
    }
    return sale;
}
// @fin

void main() {
    Nodo raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
    IO.println(porNiveles(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
