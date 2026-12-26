// @mostrar
List<String> moldes(String p) { // masa → *asa, m*sa, ma*a, mas*
    return IntStream.range(0, p.length()).mapToObj(i -> p.substring(0, i) + "*" + p.substring(i + 1)).toList();
}

int escalera(String desde, String hasta, List<String> palabras) {
    var grupos = new HashMap<String, List<String>>();
    for (var p : palabras)
        for (var m : moldes(p)) grupos.computeIfAbsent(m, k -> new ArrayList<>()).add(p);
    var cola = new ArrayDeque<>(List.of(desde));
    var largo = new HashMap<>(Map.of(desde, 1)); // las vistas, con su lugar en la escalera
    while (!cola.isEmpty()) {
        var p = cola.poll();
        if (p.equals(hasta)) return largo.get(p);
        for (var m : moldes(p)) {
            var iguales = grupos.remove(m); // cada molde se usa una sola vez
            if (iguales == null) continue;
            for (var otra : iguales)
                if (largo.putIfAbsent(otra, largo.get(p) + 1) == null) cola.add(otra);
        }
    }
    return 0;
}
// @fin

void main() {
    IO.println(escalera("masa", "peso", List.of("casa", "cosa", "mesa", "pesa", "coso", "peso")));
}
