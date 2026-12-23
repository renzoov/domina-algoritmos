void main() {
    // @mostrar
    var orden = new TreeSet<Integer>(); // un rojinegro
    for (int x : new int[] {8, 3, 10, 1, 6}) orden.add(x);

    IO.println(orden.stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(orden.first());
    IO.println(orden.higher(6)); // el siguiente
    // @fin
}
