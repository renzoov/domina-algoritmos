void main() {
    // @mostrar
    var xs = List.of(5, 2, 8, 1);

    var menores = new PriorityQueue<>(xs);
    IO.println(menores.remove());
    IO.println(menores.remove());

    var mayores = new PriorityQueue<Integer>(Comparator.reverseOrder());
    mayores.addAll(xs);
    IO.println(mayores.remove());
    // @fin
}
