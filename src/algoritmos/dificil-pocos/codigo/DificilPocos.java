// @mostrar
boolean bastan(List<List<Integer>> calles, int k) {
    if (calles.isEmpty()) return true; // todas vigiladas
    if (k == 0) return false;
    return calles.getFirst().stream().anyMatch(x -> // una punta u otra
        bastan(calles.stream().filter(c -> !c.contains(x)).toList(), k - 1));
}
// @fin

void main() {
    var calles = List.of(List.of(0, 1), List.of(0, 2), List.of(0, 3), List.of(3, 4), List.of(3, 5), List.of(5, 6));
    IO.println((bastan(calles, 2) ? "si" : "no") + " " + (bastan(calles, 3) ? "si" : "no"));
}
