// @mostrar
Deque<Integer> girar(List<Integer> valores, int k) {
    Deque<Integer> cola = new ArrayDeque<>(valores);
    for (int i = 0; i < Math.abs(k); i++) {
        if (k > 0) cola.addFirst(cola.removeLast()); // del final al principio
        else cola.addLast(cola.removeFirst());       // del principio al final
    }
    return cola;
}
// @fin

void main() {
    for (int k : new int[] {2, -1}) {
        var textos = girar(List.of(1, 2, 3, 4, 5), k).stream().map(String::valueOf).toList();
        IO.println(String.join(" ", textos));
    }
}
