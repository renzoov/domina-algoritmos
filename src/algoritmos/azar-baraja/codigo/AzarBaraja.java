// @mostrar
void reparto(List<Integer> xs, boolean justa, int i, Map<String, Integer> veces) {
    if (i == xs.size()) { // veces: cada orden y cuántas suertes llevan a él
        veces.merge(xs.toString(), 1, Integer::sum);
        return;
    }
    for (int j = justa ? i : 0; j < xs.size(); j++) { // la justa solo elige entre los que quedan
        Collections.swap(xs, i, j);
        reparto(xs, justa, i + 1, veces); // todas las suertes, no una al azar
        Collections.swap(xs, i, j); // deshace
    }
}
// @fin

void main() {
    for (boolean justa : new boolean[]{false, true}) {
        var veces = new TreeMap<String, Integer>();
        reparto(new ArrayList<>(List.of(1, 2, 3)), justa, 0, veces);
        IO.println(String.join(" ", veces.values().stream().map(String::valueOf).toList()));
    }
}
