// @mostrar
record Entrada(String ciudad, int edad, int fila) {}

Comparator<Entrada> ORDEN = Comparator.comparing(Entrada::ciudad).thenComparing(Entrada::edad).thenComparing(Entrada::fila);
int miradas = 0;

List<Integer> busca(TreeSet<Entrada> indice, String ciudad, int desde, int hasta) {
    var filas = new ArrayList<Integer>();
    for (var e : indice.tailSet(new Entrada(ciudad, desde, -1))) { // salta al primero que puede valer
        miradas++;
        if (!e.ciudad().equals(ciudad) || e.edad() > hasta) break; // todo lo demás ya queda fuera
        filas.add(e.fila());
    }
    return filas;
}
// @fin

void main() {
    String[] ciudades = {"Lima", "Quito", "Lima", "Bogota", "Lima", "Quito", "Lima", "Bogota"};
    int[] edades = {35, 28, 52, 40, 30, 33, 19, 25};
    var indice = new TreeSet<>(ORDEN);
    for (int i = 0; i < 8; i++) indice.add(new Entrada(ciudades[i], edades[i], i));
    IO.println(String.join(" ", busca(indice, "Lima", 30, 40).stream().map(String::valueOf).toList()));
    IO.println(miradas);
}
