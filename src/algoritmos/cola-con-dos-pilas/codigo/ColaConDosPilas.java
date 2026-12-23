// @mostrar
class Cola<T> {
    private final Deque<T> entrada = new ArrayDeque<>();
    private final Deque<T> salida = new ArrayDeque<>();

    void meter(T valor) {
        entrada.push(valor);
    }

    T sacar() {
        if (salida.isEmpty()) { // solo si está vacía
            while (!entrada.isEmpty()) salida.push(entrada.pop());
        }
        return salida.pop();
    }
}
// @fin

void main() {
    Cola<Integer> cola = new Cola<>();
    for (int n : new int[] {1, 2, 3}) cola.meter(n);
    IO.println(cola.sacar());
    cola.meter(4);
    for (int i = 0; i < 3; i++) IO.println(cola.sacar());
}
