// @mostrar
record Punto(long x, long y) {}
record Casilla(long x, long y) {}

Casilla casilla(Punto p, long mejor) { // el lado es la mejor distancia hasta ahora
    if (mejor == Long.MAX_VALUE) return new Casilla(0, 0);
    double lado = Math.sqrt(mejor);
    return new Casilla((long) Math.floor(p.x() / lado), (long) Math.floor(p.y() / lado));
}

long masCercanos(List<Punto> puntos) { // conviene barajarlos antes
    long mejor = Long.MAX_VALUE;
    var rejilla = new HashMap<Casilla, List<Punto>>();
    for (int i = 0; i < puntos.size(); i++) {
        var p = puntos.get(i);
        var c = casilla(p, mejor);
        long d = mejor;
        for (long x = c.x() - 1; x <= c.x() + 1; x++)
            for (long y = c.y() - 1; y <= c.y() + 1; y++)
                for (var q : rejilla.getOrDefault(new Casilla(x, y), List.of()))
                    d = Math.min(d, (p.x() - q.x()) * (p.x() - q.x()) + (p.y() - q.y()) * (p.y() - q.y()));
        if (d == 0) return 0; // dos en el mismo sitio
        if (d < mejor) { // mejora: rejilla nueva, más fina
            mejor = d;
            rejilla.clear();
            for (var q : puntos.subList(0, i))
                rejilla.computeIfAbsent(casilla(q, mejor), k -> new ArrayList<>()).add(q);
        }
        rejilla.computeIfAbsent(casilla(p, mejor), k -> new ArrayList<>()).add(p);
    }
    return mejor;
}
// @fin

void main() {
    int[][] xs = {{1, 1}, {8, 6}, {3, 7}, {7, 1}, {4, 4}, {5, 3}, {9, 9}};
    IO.println(masCercanos(Arrays.stream(xs).map(p -> new Punto(p[0], p[1])).toList()));
}
