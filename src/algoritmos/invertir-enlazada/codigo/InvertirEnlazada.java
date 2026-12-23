class Nodo {
    int valor;
    Nodo siguiente;

    Nodo(int valor, Nodo siguiente) {
        this.valor = valor;
        this.siguiente = siguiente;
    }
}

// @mostrar
Nodo invertir(Nodo inicio) {
    Nodo previo = null;
    Nodo nodo = inicio;
    while (nodo != null) {
        Nodo proximo = nodo.siguiente;
        nodo.siguiente = previo;
        previo = nodo;
        nodo = proximo;
    }
    return previo;
}
// @fin

void main() {
    Nodo lista = new Nodo(7, new Nodo(3, new Nodo(9, new Nodo(5, null))));
    for (Nodo n = invertir(lista); n != null; n = n.siguiente) IO.println(n.valor);
}
