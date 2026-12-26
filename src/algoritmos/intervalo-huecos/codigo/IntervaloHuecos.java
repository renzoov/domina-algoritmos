// @mostrar
record Rato(int desde, int hasta) {
    public String toString() { return desde + "-" + hasta; }
}

List<Rato> huecos(List<List<Rato>> agendas) {
    var todas = agendas.stream().flatMap(List::stream).sorted(Comparator.comparingInt(Rato::desde)).toList(); // juntas y en orden
    var libres = new ArrayList<Rato>();
    int ocupado = todas.getFirst().hasta(); // hasta qué hora hay alguien ocupado
    for (var r : todas) {
        if (r.desde() > ocupado) libres.add(new Rato(ocupado, r.desde())); // nadie hasta aquí: hueco
        ocupado = Math.max(ocupado, r.hasta()); // el máximo: puede acabar antes
    }
    return libres;
}
// @fin

void main() {
    var r = huecos(List.of(List.of(new Rato(1, 3), new Rato(6, 7)), List.of(new Rato(2, 4)), List.of(new Rato(2, 5), new Rato(9, 12))));
    IO.println(String.join(" ", r.stream().map(Rato::toString).toList()));
}
