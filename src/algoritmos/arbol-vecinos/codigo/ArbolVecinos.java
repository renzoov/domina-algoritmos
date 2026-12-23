// @mostrar
class Nodo {
    int valor;
    Nodo izq, der;
    Nodo(int valor) { this.valor = valor; }
    Nodo(int valor, Nodo izq, Nodo der) { this.valor = valor; this.izq = izq; this.der = der; }
}

int minimo(Nodo n) {
    while (n.izq != null) n = n.izq;
    return n.valor;
}

int sucesor(Nodo n, int x) {
    int mejor = -1; // -1: no hay ninguno mayor
    while (n != null) {
        if (n.valor > x) {
            mejor = n.valor; // sirve; ¿habrá uno más cercano?
            n = n.izq;
        } else n = n.der;
    }
    return mejor;
}

int predecesor(Nodo n, int x) {
    int mejor = -1;
    while (n != null) {
        if (n.valor < x) {
            mejor = n.valor;
            n = n.der;
        } else n = n.izq;
    }
    return mejor;
}
// @fin

void main() {
    Nodo raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
    IO.println(minimo(raiz));
    IO.println(sucesor(raiz, 8));
    IO.println(predecesor(raiz, 8));
}
