// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

boolean esta(Nodo n, int x) {
    while (n != null) {
        if (x == n.valor) return true;
        n = x < n.valor ? n.izq : n.der;
    }
    return false; // se acabó el camino
}

boolean estaRecursivo(Nodo n, int x) {
    if (n == null) return false;
    if (x == n.valor) return true;
    return estaRecursivo(x < n.valor ? n.izq : n.der, x);
}
// @fin

void main() {
    Nodo raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
    IO.println(esta(raiz, 7) ? "si" : "no");
    IO.println(esta(raiz, 5) ? "si" : "no");
    IO.println(estaRecursivo(raiz, 7) ? "si" : "no");
    IO.println(estaRecursivo(raiz, 5) ? "si" : "no");
}
