// @mostrar
class Nodo {
    int valor;
    Nodo anterior, siguiente;
}

class ListaDoble {
    Nodo inicio, fin;

    Nodo agregar(int valor) {
        Nodo nodo = new Nodo();
        nodo.valor = valor;
        nodo.anterior = fin;
        if (fin == null) inicio = nodo;
        else fin.siguiente = nodo;
        fin = nodo;
        return nodo;
    }

    void quitar(Nodo nodo) {
        if (nodo.anterior == null) inicio = nodo.siguiente;
        else nodo.anterior.siguiente = nodo.siguiente;
        if (nodo.siguiente == null) fin = nodo.anterior;
        else nodo.siguiente.anterior = nodo.anterior;
    }
}
// @fin

void main() {
    ListaDoble lista = new ListaDoble();
    lista.agregar(7);
    Nodo medio = lista.agregar(3);
    lista.agregar(9);
    lista.quitar(medio);
    for (Nodo nodo = lista.fin; nodo != null; nodo = nodo.anterior) IO.println(nodo.valor);
}
