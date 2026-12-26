// @mostrar
List<Integer> venElMar(int[] alturas) {
    var pila = new ArrayList<Integer>(); // posiciones, de más alto a más bajo
    for (int i = 0; i < alturas.length; i++) {
        while (!pila.isEmpty() && alturas[pila.getLast()] <= alturas[i])
            pila.removeLast(); // el nuevo le tapa la vista para siempre
        pila.add(i);
    }
    return pila;
}
// @fin

void main() {
    IO.println(String.join(" ", venElMar(new int[]{3, 5, 2, 4, 1}).stream().map(String::valueOf).toList()));
}
