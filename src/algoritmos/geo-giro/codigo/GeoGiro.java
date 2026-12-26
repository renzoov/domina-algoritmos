// @mostrar
record Punto(long x, long y) {}

String giro(Punto a, Punto b, Punto c) {
    long cruz = (b.x() - a.x()) * (c.y() - a.y()) - (b.y() - a.y()) * (c.x() - a.x());
    if (cruz > 0) return "izquierda";
    return cruz < 0 ? "derecha" : "recto";
}
// @fin

void main() {
    var o = new Punto(0, 0);
    var b = new Punto(4, 1);
    IO.println(giro(o, b, new Punto(5, 4)) + " " + giro(o, b, new Punto(6, 0)) + " " + giro(o, new Punto(2, 1), new Punto(6, 3)));
}
