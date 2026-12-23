// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

List<Integer> postorden(Nodo raiz) {
    var sale = new ArrayList<Integer>();
    visita(raiz, sale);
    return sale;
}

void visita(Nodo n, List<Integer> sale) {
    if (n == null) return;
    visita(n.izq, sale);
    visita(n.der, sale);
    sale.add(n.valor); // el nodo, al final
}

int suma(Nodo n) {
    if (n == null) return 0;
    return suma(n.izq) + suma(n.der) + n.valor;
}
// @fin

void main() {
    Nodo raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
    IO.println(postorden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(suma(raiz));
}
