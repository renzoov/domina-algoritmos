// @mostrar
class Cola {
    private final int[] datos;
    private int frente = 0;
    int cantidad = 0;

    Cola(int capacidad) {
        datos = new int[capacidad];
    }

    boolean meter(int valor) {
        if (cantidad == datos.length) return false; // está llena
        datos[(frente + cantidad) % datos.length] = valor;
        cantidad++;
        return true;
    }

    int sacar() {
        if (cantidad == 0) throw new NoSuchElementException("la cola está vacía");
        int valor = datos[frente];
        frente = (frente + 1) % datos.length;
        cantidad--;
        return valor;
    }
}
// @fin

void main() {
    Cola cola = new Cola(3);
    for (int n : new int[] {7, 3, 9}) cola.meter(n);
    IO.println(cola.sacar());
    cola.meter(5);
    while (cola.cantidad > 0) IO.println(cola.sacar());
}
