// @mostrar
class Flujo {
    PriorityQueue<Integer> bajos = new PriorityQueue<>(Comparator.reverseOrder()); // da el mayor
    PriorityQueue<Integer> altos = new PriorityQueue<>(); // da el menor

    void meter(int x) {
        bajos.add(x);
        altos.add(bajos.remove()); // pasa el mayor
        if (altos.size() > bajos.size()) bajos.add(altos.remove()); // vuelve el menor
    }

    // Con una cantidad par, la mitad de la suma (aquí, sin decimales)
    int mediana() {
        if (bajos.size() > altos.size()) return bajos.peek();
        return (bajos.peek() + altos.peek()) / 2;
    }
}
// @fin

void main() {
    var f = new Flujo();
    f.meter(5);
    f.meter(2);
    f.meter(8);
    IO.println(f.mediana());
    f.meter(9);
    f.meter(1);
    IO.println(f.mediana());
}
