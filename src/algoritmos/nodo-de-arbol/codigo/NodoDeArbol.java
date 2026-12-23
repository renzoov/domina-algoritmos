// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

int cuenta(Nodo n) {
    return n == null ? 0 : 1 + cuenta(n.izq) + cuenta(n.der);
}

int altura(Nodo n) {
    // El árbol vacío vale -1 para que una hoja valga 0
    return n == null ? -1 : 1 + Math.max(altura(n.izq), altura(n.der));
}
// @fin

void main() {
    Nodo raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), null)), new Nodo(10, null, new Nodo(14)));
    IO.println(cuenta(raiz));
    IO.println(altura(raiz));
}
