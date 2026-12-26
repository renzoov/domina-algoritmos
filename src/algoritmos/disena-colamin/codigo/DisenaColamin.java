// @mostrar
class PilaMin {
    private final Deque<int[]> xs = new ArrayDeque<>(); // parejas: valor y mínimo hasta ahí

    void poner(int x) { xs.push(new int[]{x, Math.min(x, minimo())}); }
    int quitar() { return xs.pop()[0]; }
    int minimo() { return xs.isEmpty() ? Integer.MAX_VALUE : xs.peek()[1]; }
    boolean vacia() { return xs.isEmpty(); }
}

class ColaMin {
    private final PilaMin entra = new PilaMin(), sale = new PilaMin();

    void poner(int x) { entra.poner(x); }

    int quitar() {
        if (sale.vacia()) // se da la vuelta solo cuando hace falta
            while (!entra.vacia()) sale.poner(entra.quitar());
        return sale.quitar();
    }

    int minimo() { return Math.min(entra.minimo(), sale.minimo()); }
}
// @fin

void main() {
    var c = new ColaMin();
    for (int x : new int[]{5, 3, 4}) c.poner(x);
    IO.println(c.minimo());
    IO.println(c.quitar() + " " + c.quitar());
    IO.println(c.minimo());
}
