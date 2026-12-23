// @mostrar
int donde(List<Integer> lista, int x) {
    int izq = 0, der = lista.size() - 1;
    while (izq <= der) {
        int medio = izq + (der - izq) / 2;
        if (lista.get(medio) < x) izq = medio + 1;
        else der = medio - 1;
    }
    return izq; // el primero que no es menor que x
}

void insertar(List<Integer> lista, int x) {
    lista.add(donde(lista, x), x);
}
// @fin

void main() {
    List<Integer> lista = new ArrayList<>(List.of(2, 5, 8, 12));
    IO.println(donde(lista, 6));
    for (int x : new int[] {6, 20}) insertar(lista, x);
    IO.println(String.join(" ", lista.stream().map(String::valueOf).toList()));
}
