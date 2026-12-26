// @mostrar
record Punto(long x, long y) {}

long cruz(Punto a, Punto b, Punto c) {
    return (b.x() - a.x()) * (c.y() - a.y()) - (b.y() - a.y()) * (c.x() - a.x());
}

List<Punto> media(List<Punto> orden) {
    var m = new ArrayList<Punto>();
    for (var p : orden) {
        while (m.size() > 1 && cruz(m.get(m.size() - 2), m.getLast(), p) <= 0)
            m.removeLast(); // el último se quedaba hacia dentro
        m.add(p);
    }
    m.removeLast(); // la punta la pone la otra media
    return m;
}

List<Punto> envolvente(List<Punto> puntos) {
    var ps = new ArrayList<>(puntos);
    ps.sort(Comparator.comparingLong(Punto::x).thenComparingLong(Punto::y)); // de izquierda a derecha
    if (ps.size() < 3) return ps;
    var sale = new ArrayList<>(media(ps)); // la de abajo
    sale.addAll(media(ps.reversed())); // y la de arriba
    return sale;
}
// @fin

void main() {
    int[][] xs = {{0, 1}, {1, 4}, {2, 0}, {2, 2}, {4, 2}, {5, 4}, {6, 1}};
    var r = envolvente(Arrays.stream(xs).map(p -> new Punto(p[0], p[1])).toList());
    IO.println(String.join(" ", r.stream().map(p -> p.x() + "," + p.y()).toList()));
}
