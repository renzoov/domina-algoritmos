// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

List<Integer> preorden(Nodo raiz) {
    var sale = new ArrayList<Integer>();
    visita(raiz, sale);
    return sale;
}

void visita(Nodo n, List<Integer> sale) {
    if (n == null) return;
    sale.add(n.valor); // primero el nodo
    visita(n.izq, sale);
    visita(n.der, sale);
}

List<Integer> conPila(Nodo raiz) {
    var sale = new ArrayList<Integer>();
    var pila = new ArrayDeque<Nodo>();
    if (raiz != null) pila.push(raiz);
    while (!pila.isEmpty()) {
        Nodo n = pila.pop();
        sale.add(n.valor);
        if (n.der != null) pila.push(n.der); // la derecha entra antes...
        if (n.izq != null) pila.push(n.izq); // ...para que la izquierda salga antes
    }
    return sale;
}
// @fin

void main() {
    Nodo raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
    IO.println(preorden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(conPila(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
