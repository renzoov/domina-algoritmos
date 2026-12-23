// @mostrar
class ColaDePrioridad {
    record Tarea(String tarea, int urgencia, int turno) {}

    // Primero la urgencia; en un empate, la que llegó antes
    PriorityQueue<Tarea> datos = new PriorityQueue<>(
        Comparator.comparingInt(Tarea::urgencia).thenComparingInt(Tarea::turno));
    int turno = 0;

    void meter(String tarea, int urgencia) {
        datos.add(new Tarea(tarea, urgencia, turno++));
    }

    String sacar() {
        return datos.remove().tarea();
    }
}
// @fin

void main() {
    var c = new ColaDePrioridad();
    c.meter("correo", 3);
    c.meter("fuego", 1);
    c.meter("foto", 3);
    IO.println(c.sacar());
    IO.println(c.sacar());
    IO.println(c.sacar());
}
