// @mostrar
record Racha(int valor, int veces) {}

int[] diferencias(int[] xs) { // cada uno, menos el anterior
    return IntStream.range(0, xs.length).map(i -> xs[i] - (i > 0 ? xs[i - 1] : 0)).toArray();
}

List<Racha> rachas(int[] xs) {
    var sale = new ArrayList<Racha>();
    for (int x : xs) {
        if (!sale.isEmpty() && sale.getLast().valor() == x) sale.add(new Racha(x, sale.removeLast().veces() + 1));
        else sale.add(new Racha(x, 1));
    }
    return sale;
}

int[] recupera(List<Racha> rs) { // al revés, sin perder nada
    var xs = IntStream.builder();
    int va = 0;
    for (var r : rs)
        for (int i = 0; i < r.veces(); i++) xs.add(va += r.valor());
    return xs.build().toArray();
}
// @fin

void main() {
    int[] fila = {10, 12, 14, 16, 18, 20, 20, 20, 20};
    IO.println(rachas(fila).size());
    var rs = rachas(diferencias(fila));
    IO.println(String.join(" ", rs.stream().map(r -> r.valor() + "x" + r.veces()).toList()));
    if (!Arrays.equals(recupera(rs), fila)) IO.println("mal");
}
