// @mostrar
class Pila<T> {
    private final List<T> datos = new ArrayList<>();

    boolean vacia() {
        return datos.isEmpty();
    }

    void poner(T valor) {
        datos.add(valor);
    }

    T quitar() {
        if (vacia()) throw new NoSuchElementException("la pila está vacía");
        return datos.removeLast();
    }

    T cima() {
        if (vacia()) throw new NoSuchElementException("la pila está vacía");
        return datos.getLast();
    }
}
// @fin

void main() {
    Pila<Integer> pila = new Pila<>();
    for (int n : new int[] {7, 3, 9}) pila.poner(n);
    IO.println(pila.quitar());
    IO.println(pila.cima());
}
