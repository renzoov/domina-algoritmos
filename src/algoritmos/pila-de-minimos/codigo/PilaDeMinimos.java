// @mostrar
class PilaDeMinimos {
    private final Deque<Integer> datos = new ArrayDeque<>();
    private final Deque<Integer> minimos = new ArrayDeque<>();

    void poner(int valor) {
        datos.push(valor);
        minimos.push(minimos.isEmpty() ? valor : Math.min(valor, minimos.peek()));
    }

    int quitar() {
        minimos.pop();
        return datos.pop();
    }

    int minimo() {
        return minimos.element();
    }
}
// @fin

void main() {
    PilaDeMinimos pila = new PilaDeMinimos();
    for (int n : new int[] {5, 7, 3}) pila.poner(n);
    IO.println(pila.minimo());
    pila.quitar();
    IO.println(pila.minimo());
}
