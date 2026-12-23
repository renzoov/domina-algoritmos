// @mostrar
Map<String, Integer> contar(List<String> palabras) {
    Map<String, Integer> veces = new HashMap<>();
    for (String p : palabras) {
        veces.put(p, veces.getOrDefault(p, 0) + 1);
    }
    return veces;
}

List<String> sinRepetir(List<String> palabras) {
    Set<String> vistas = new HashSet<>();
    List<String> resultado = new ArrayList<>();
    for (String p : palabras) {
        if (vistas.add(p)) resultado.add(p); // add dice si era nueva
    }
    return resultado;
}
// @fin

void main() {
    List<String> palabras = List.of("sol mar sol luz mar sol".split(" "));
    IO.println(contar(palabras).get("sol"));
    IO.println(String.join(" ", sinRepetir(palabras)));
}
