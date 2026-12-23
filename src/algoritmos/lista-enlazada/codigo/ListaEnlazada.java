// @mostrar
class Nodo {
    int valor;
    Nodo siguiente;

    Nodo(int valor, Nodo siguiente) {
        this.valor = valor;
        this.siguiente = siguiente;
    }
}

class Lista {
    Nodo inicio;

    void agregarAlPrincipio(int valor) {
        inicio = new Nodo(valor, inicio);
    }

    int posicion(int valor) {
        int i = 0;
        for (Nodo nodo = inicio; nodo != null; nodo = nodo.siguiente) {
            if (nodo.valor == valor) return i;
            i++;
        }
        return -1;
    }

    List<Integer> valores() {
        List<Integer> vistos = new ArrayList<>();
        for (Nodo nodo = inicio; nodo != null; nodo = nodo.siguiente) {
            vistos.add(nodo.valor);
        }
        return vistos;
    }
}
// @fin

void main() {
    Lista lista = new Lista();
    for (int n : new int[] {9, 3, 7}) lista.agregarAlPrincipio(n);
    IO.println(String.join(" ", lista.valores().stream().map(String::valueOf).toList()));
    IO.println(lista.posicion(9) + " " + lista.posicion(4));
}
