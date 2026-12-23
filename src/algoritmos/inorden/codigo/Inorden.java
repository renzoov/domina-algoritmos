// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

List<Integer> inorden(Nodo raiz) {
    var sale = new ArrayList<Integer>();
    visita(raiz, sale);
    return sale;
}

void visita(Nodo n, List<Integer> sale) {
    if (n == null) return;
    visita(n.izq, sale);
    sale.add(n.valor); // el nodo, en medio
    visita(n.der, sale);
}

List<Integer> conPila(Nodo raiz) {
    var sale = new ArrayList<Integer>();
    var pila = new ArrayDeque<Nodo>();
    Nodo n = raiz;
    while (n != null || !pila.isEmpty()) {
        while (n != null) { // baja por la izquierda
            pila.push(n);
            n = n.izq;
        }
        n = pila.pop();
        sale.add(n.valor);
        n = n.der; // y ahora, su derecha
    }
    return sale;
}
// @fin

void main() {
    Nodo raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
    IO.println(inorden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(conPila(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
