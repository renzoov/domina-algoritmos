// @mostrar
record Punto(double x, double y) {}

boolean dentro(List<Punto> figura, Punto p) {
    boolean esta = false;
    var a = figura.getLast();
    for (var b : figura) { // cada lado, de a hasta b
        if (a.y() > p.y() != b.y() > p.y()) { // el lado pasa por la altura del punto
            double corte = a.x() + (p.y() - a.y()) * (b.x() - a.x()) / (b.y() - a.y());
            if (p.x() < corte) esta = !esta; // un cruce a la derecha
        }
        a = b;
    }
    return esta;
}
// @fin

void main() {
    var u = Stream.of(new int[][]{{0, 0}, {6, 0}, {6, 5}, {4, 5}, {4, 2}, {2, 2}, {2, 5}, {0, 5}}).map(p -> new Punto(p[0], p[1])).toList();
    IO.println(String.join(" ", Stream.of(new Punto(1, 3), new Punto(3, 4), new Punto(7, 1)).map(p -> dentro(u, p) ? "si" : "no").toList()));
}
