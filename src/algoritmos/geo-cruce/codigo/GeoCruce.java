// @mostrar
record Punto(long x, long y) {}

int lado(Punto a, Punto b, Punto c) { // 1 izquierda, -1 derecha, 0 en la recta
    return Long.signum((b.x() - a.x()) * (c.y() - a.y()) - (b.y() - a.y()) * (c.x() - a.x()));
}

boolean dentro(Punto a, Punto b, Punto p) { // p ya está en la recta: ¿cae entre a y b?
    return Math.min(a.x(), b.x()) <= p.x() && p.x() <= Math.max(a.x(), b.x())
        && Math.min(a.y(), b.y()) <= p.y() && p.y() <= Math.max(a.y(), b.y());
}

boolean seCruzan(Punto a, Punto b, Punto c, Punto d) {
    int l1 = lado(a, b, c), l2 = lado(a, b, d), l3 = lado(c, d, a), l4 = lado(c, d, b);
    if (l1 != l2 && l3 != l4) return true; // cada uno separa las puntas del otro
    return (l1 == 0 && dentro(a, b, c)) || (l2 == 0 && dentro(a, b, d))
        || (l3 == 0 && dentro(c, d, a)) || (l4 == 0 && dentro(c, d, b));
}
// @fin

void main() {
    long[][] casos = {{0, 0, 6, 4, 1, 4, 5, 0}, {0, 0, 2, 4, 3, 0, 6, 1}, {0, 0, 4, 2, 4, 2, 6, 0}};
    var sale = new ArrayList<String>();
    for (var x : casos)
        sale.add(seCruzan(new Punto(x[0], x[1]), new Punto(x[2], x[3]), new Punto(x[4], x[5]), new Punto(x[6], x[7])) ? "si" : "no");
    IO.println(String.join(" ", sale));
}
