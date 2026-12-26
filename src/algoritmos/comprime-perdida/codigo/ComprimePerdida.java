// @mostrar
int[] redondea(int[] tonos, int paso) {
    return Arrays.stream(tonos).map(x -> (x + paso / 2) / paso * paso).toArray(); // al múltiplo más cercano
}

int mayorError(int[] a, int[] b) {
    int mayor = 0;
    for (int i = 0; i < a.length; i++) mayor = Math.max(mayor, Math.abs(a[i] - b[i]));
    return mayor;
}
// @fin

void main() {
    int[] tonos = {98, 101, 97, 103, 180, 184, 181, 186}, nuevos = redondea(tonos, 32);
    IO.println(String.join(" ", Arrays.stream(nuevos).mapToObj(String::valueOf).toList()));
    IO.println(mayorError(tonos, nuevos));
}
