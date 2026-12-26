// @mostrar
Map<String, Map<Integer, Integer>> construye(List<String> paginas) { // de cada palabra, en qué páginas y cuántas veces
    var indice = new HashMap<String, Map<Integer, Integer>>();
    for (int p = 0; p < paginas.size(); p++)
        for (var palabra : paginas.get(p).split(" "))
            indice.computeIfAbsent(palabra, k -> new HashMap<>()).merge(p, 1, Integer::sum);
    return indice;
}

List<Integer> busca(Map<String, Map<Integer, Integer>> indice, int cuantas, String consulta) {
    var puntos = new TreeMap<Integer, Double>();
    for (var palabra : consulta.split(" ")) {
        var donde = indice.getOrDefault(palabra, Map.of());
        double vale = Math.log((double) cuantas / donde.size()); // las palabras raras valen más
        donde.forEach((p, veces) -> puntos.merge(p, veces * vale, Double::sum));
    }
    return puntos.keySet().stream().sorted(Comparator.comparing(p -> -puntos.get(p))).toList();
}
// @fin

void main() {
    var paginas = List.of("el gato duerme y el gato come", "el gato y el perro", "un gato negro", "el perro come");
    var r = busca(construye(paginas), paginas.size(), "gato negro");
    IO.println(String.join(" ", r.stream().map(String::valueOf).toList()));
}
