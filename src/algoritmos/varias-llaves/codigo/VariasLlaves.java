// @mostrar
record Persona(String nombre, String ciudad, int edad) {}

List<Persona> ordenar(List<Persona> gente) {
    return gente.stream()
        .sorted(Comparator.comparing(Persona::ciudad)
            .thenComparing(Comparator.comparingInt(Persona::edad).reversed()))
        .toList();
}
// @fin

void main() {
    var gente = List.of(new Persona("Eva", "Lima", 30), new Persona("Leo", "Cusco", 25),
        new Persona("Ana", "Lima", 41), new Persona("Sol", "Cusco", 38));
    IO.println(String.join(" ", ordenar(gente).stream().map(Persona::nombre).toList()));
}
