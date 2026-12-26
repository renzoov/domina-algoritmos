// @mostrar
String porFrecuencia(String texto) {
    var veces = new TreeMap<Character, Integer>(); // ya ordenado por letra
    for (char c : texto.toCharArray()) veces.merge(c, 1, Integer::sum); // la primera vez, 1
    var pares = new ArrayList<>(veces.entrySet());
    pares.sort((x, y) -> y.getValue() - x.getValue()); // más veces primero; los empates siguen por letra
    var piezas = new ArrayList<String>();
    for (var p : pares) piezas.add("" + p.getKey() + p.getValue());
    return String.join(" ", piezas);
}
// @fin

void main() {
    IO.println(porFrecuencia("banana"));
}
