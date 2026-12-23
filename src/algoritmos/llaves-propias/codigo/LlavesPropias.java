// @mostrar
class Punto {
    final int x, y;

    Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object otro) {
        return otro instanceof Punto p && x == p.x && y == p.y;
    }

    @Override
    public int hashCode() {
        return 31 * x + y;
    }
}

// Lo mismo, escrito por el compilador:
record Punto2(int x, int y) {}
// @fin

void main() {
    Map<Punto, String> tesoros = new HashMap<>();
    tesoros.put(new Punto(2, 3), "vacio");
    tesoros.put(new Punto(5, 1), "mapa");
    tesoros.put(new Punto(2, 3), "cofre");
    IO.println(tesoros.get(new Punto(2, 3)));
    IO.println(tesoros.size());
}
