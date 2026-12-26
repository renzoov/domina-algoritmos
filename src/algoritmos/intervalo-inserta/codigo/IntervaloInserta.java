// @mostrar
record Rato(int desde, int hasta) {
    public String toString() { return desde + "-" + hasta; }
}

List<Rato> inserta(List<Rato> ratos, Rato nuevo) {
    int i = 0, n = ratos.size(), desde = nuevo.desde(), hasta = nuevo.hasta();
    var sale = new ArrayList<Rato>();
    while (i < n && ratos.get(i).hasta() < desde) sale.add(ratos.get(i++)); // acaban antes: iguales
    for (; i < n && ratos.get(i).desde() <= hasta; i++) { // se tocan: se pegan al nuevo
        desde = Math.min(desde, ratos.get(i).desde());
        hasta = Math.max(hasta, ratos.get(i).hasta());
    }
    sale.add(new Rato(desde, hasta));
    sale.addAll(ratos.subList(i, n)); // empiezan después: iguales
    return sale;
}
// @fin

void main() {
    var r = inserta(List.of(new Rato(1, 2), new Rato(3, 5), new Rato(6, 7), new Rato(8, 10), new Rato(12, 16)), new Rato(4, 8));
    IO.println(String.join(" ", r.stream().map(Rato::toString).toList()));
}
