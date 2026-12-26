// @mostrar
record Cita(int desde, int hasta) {
    public String toString() { return desde + "-" + hasta; }
}

String primerChoque(List<Cita> citas) {
    var orden = citas.stream().sorted(Comparator.comparingInt(Cita::desde)).toList(); // por la hora de empezar
    for (int i = 1; i < orden.size(); i++) { // basta con las vecinas
        Cita a = orden.get(i - 1), b = orden.get(i);
        if (b.desde() < a.hasta()) return a + " " + b; // empieza antes de que acabe la otra
    }
    return "ninguna";
}
// @fin

void main() {
    IO.println(primerChoque(List.of(new Cita(9, 10), new Cita(13, 15), new Cita(10, 12), new Cita(14, 16), new Cita(17, 18))));
}
