// @mostrar
class Nodo {
    int valor;
    Nodo siguiente;

    Nodo(int valor, Nodo siguiente) {
        this.valor = valor;
        this.siguiente = siguiente;
    }
}

void insertarDespues(Nodo nodo, int valor) {
    nodo.siguiente = new Nodo(valor, nodo.siguiente);
}

Nodo borrar(Nodo inicio, int valor) {
    if (inicio == null) return null;
    if (inicio.valor == valor) return inicio.siguiente;
    Nodo anterior = inicio;
    while (anterior.siguiente != null) {
        if (anterior.siguiente.valor == valor) {
            anterior.siguiente = anterior.siguiente.siguiente;
            break;
        }
        anterior = anterior.siguiente;
    }
    return inicio;
}
// @fin

void main() {
    Nodo inicio = new Nodo(7, new Nodo(3, new Nodo(9, null)));
    insertarDespues(inicio.siguiente, 5);
    inicio = borrar(inicio, 7);
    for (Nodo nodo = inicio; nodo != null; nodo = nodo.siguiente) IO.println(nodo.valor);
}
