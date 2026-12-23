// @mostrar
List<String> bolsas(String[] cosas) {
    var halladas = new ArrayList<String>();
    decidir(cosas, 0, new ArrayList<>(), halladas);
    return halladas;
}

void decidir(String[] cosas, int k, List<String> bolsa, List<String> halladas) {
    if (k == cosas.length) { // todo decidido
        halladas.add(bolsa.isEmpty() ? "nada" : String.join("+", bolsa));
        return;
    }
    bolsa.add(cosas[k]); // sí lo llevo
    decidir(cosas, k + 1, bolsa, halladas);
    bolsa.removeLast(); // deshacer
    decidir(cosas, k + 1, bolsa, halladas); // no lo llevo
}
// @fin

void main() {
    var xs = new String[]{"pan", "uva", "sal"};
    IO.println(String.join(" ", bolsas(xs)));
}
