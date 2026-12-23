// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

Nodo insertar(Nodo n, int x) {
    if (n == null) return new Nodo(x); // aquí hay un hueco: es su sitio
    if (x < n.valor) n.izq = insertar(n.izq, x);
    else if (x > n.valor) n.der = insertar(n.der, x);
    return n; // si ya estaba, no cambia nada
}

List<Integer> enOrden(Nodo n) {
    var sale = new ArrayList<Integer>();
    if (n != null) {
        sale.addAll(enOrden(n.izq));
        sale.add(n.valor);
        sale.addAll(enOrden(n.der));
    }
    return sale;
}
// @fin

void main() {
    Nodo raiz = null;
    raiz = insertar(raiz, 8);
    raiz = insertar(raiz, 3);
    raiz = insertar(raiz, 10);
    raiz = insertar(raiz, 1);
    raiz = insertar(raiz, 6);
    raiz = insertar(raiz, 3);
    IO.println(enOrden(raiz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
