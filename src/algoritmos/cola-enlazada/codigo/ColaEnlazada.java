// @mostrar
class Nodo {
    int valor;
    Nodo siguiente;

    Nodo(int valor) {
        this.valor = valor;
    }
}

class Cola {
    private Nodo frente;
    private Nodo ultimo;

    void meter(int valor) {
        Nodo nuevo = new Nodo(valor);
        if (ultimo == null) frente = nuevo; // estaba vacía
        else ultimo.siguiente = nuevo;
        ultimo = nuevo;
    }

    int sacar() {
        if (frente == null) throw new NoSuchElementException("la cola está vacía");
        int valor = frente.valor;
        frente = frente.siguiente;
        if (frente == null) ultimo = null; // se quedó vacía
        return valor;
    }
}
// @fin

void main() {
    Cola cola = new Cola();
    cola.meter(7);
    cola.meter(3);
    IO.println(cola.sacar());
    IO.println(cola.sacar());
    cola.meter(9);
    IO.println(cola.sacar());
}
