class Nodo {
    int valor;
    Nodo siguiente;

    Nodo(int valor, Nodo siguiente) {
        this.valor = valor;
        this.siguiente = siguiente;
    }
}

// @mostrar
Nodo mitad(Nodo inicio) {
    Nodo lento = inicio, rapido = inicio;
    while (rapido != null && rapido.siguiente != null) {
        lento = lento.siguiente;
        rapido = rapido.siguiente.siguiente;
    }
    return lento;
}

boolean hayCiclo(Nodo inicio) {
    Nodo lento = inicio, rapido = inicio;
    while (rapido != null && rapido.siguiente != null) {
        lento = lento.siguiente;
        rapido = rapido.siguiente.siguiente;
        if (lento == rapido) return true;
    }
    return false;
}
// @fin

void main() {
    Nodo cinco = new Nodo(5, null);
    Nodo tres = new Nodo(3, new Nodo(4, cinco));
    Nodo lista = new Nodo(1, new Nodo(2, tres));
    IO.println(mitad(lista).valor);
    IO.println(hayCiclo(lista) ? 1 : 0);
    cinco.siguiente = tres;
    IO.println(hayCiclo(lista) ? 1 : 0);
}
