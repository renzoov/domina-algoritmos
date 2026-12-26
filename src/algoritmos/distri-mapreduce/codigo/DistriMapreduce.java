// @mostrar
record Pareja(String clave, int valor) {}

Stream<Pareja> mapea(String texto) { // una máquina, un texto
    return Arrays.stream(texto.split(" ")).map(palabra -> new Pareja(palabra, 1));
}

List<Map<String, List<Integer>>> reparte(Stream<Pareja> parejas, int maquinas) { // la misma palabra, a la misma máquina
    var cajas = new ArrayList<Map<String, List<Integer>>>();
    for (int i = 0; i < maquinas; i++) cajas.add(new HashMap<>());
    parejas.forEach(p -> cajas.get(p.clave().chars().sum() % maquinas)
        .computeIfAbsent(p.clave(), k -> new ArrayList<>()).add(p.valor()));
    return cajas;
}

Pareja reduce(String clave, List<Integer> valores) { // una máquina, una palabra
    return new Pareja(clave, valores.stream().mapToInt(x -> x).sum());
}

Stream<Pareja> cuenta(List<String> textos, int maquinas) {
    return reparte(textos.stream().flatMap(this::mapea), maquinas).stream()
        .flatMap(caja -> caja.entrySet().stream().map(e -> reduce(e.getKey(), e.getValue())));
}
// @fin

void main() {
    cuenta(List.of("sol mar sol", "mar luz", "rio sol mar"), 2).sorted(Comparator.comparing(Pareja::clave))
        .forEach(p -> IO.println(p.clave() + " " + p.valor()));
}
