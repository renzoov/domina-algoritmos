// @mostrar
record Punto(int x, int y) {
    int lejos() { return x * x + y * y; } // sin raíz: el orden es el mismo
}

List<Punto> cercanos(List<Punto> puntos, int k) {
    var ps = new ArrayList<>(puntos);
    int desde = 0, hasta = ps.size() - 1;
    while (desde < hasta) {
        int pivote = ps.get(hasta).lejos(), corte = desde;
        for (int i = desde; i < hasta; i++) // los más cercanos que el pivote, delante
            if (ps.get(i).lejos() < pivote) Collections.swap(ps, i, corte++);
        Collections.swap(ps, corte, hasta);
        if (corte == k) break; // delante quedan justo k
        if (corte < k) desde = corte + 1;
        else hasta = corte - 1;
    }
    return ps.subList(0, k);
}
// @fin

void main() {
    var r = cercanos(List.of(new Punto(3, 3), new Punto(5, -1), new Punto(-2, 4), new Punto(1, 1), new Punto(0, -3)), 2);
    IO.println(String.join(" ", r.stream().sorted(Comparator.comparingInt(Punto::x)).map(p -> p.x() + "," + p.y()).toList()));
}
