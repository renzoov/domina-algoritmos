// @mostrar
long mezcla(String texto) { // un hash de 31 bits, bien revuelto
    long h = 2026;
    for (char letra : texto.toCharArray()) h = (h * 48271 + letra) % 2147483647;
    for (int i = 0; i < 3; i++) h = (h ^ (h >> 15)) * 48271 % 2147483647;
    return h;
}

class Anillo {
    private final TreeMap<Long, String> puntos = new TreeMap<>(); // de sitio a servidor, en orden

    void llega(String servidor, int copias) {
        for (int i = 0; i < copias; i++) puntos.put(mezcla(servidor + "#" + i), servidor); // en muchos sitios
    }

    String deQuien(String clave) { // el primer punto siguiendo el círculo
        var p = puntos.ceilingEntry(mezcla(clave));
        return (p != null ? p : puntos.firstEntry()).getValue();
    }
}
// @fin

void main() {
    var claves = IntStream.range(0, 1000).mapToObj(i -> "clave" + i).toList();
    var anillo = new Anillo();
    for (var s : List.of("A", "B", "C", "D")) anillo.llega(s, 100);
    var antes = claves.stream().map(anillo::deQuien).toList();
    anillo.llega("E", 100);
    long conResto = claves.stream().filter(c -> mezcla(c) % 4 != mezcla(c) % 5).count();
    long conAnillo = IntStream.range(0, 1000).filter(i -> !anillo.deQuien(claves.get(i)).equals(antes.get(i))).count();
    IO.println(conResto + " " + conAnillo);
}
