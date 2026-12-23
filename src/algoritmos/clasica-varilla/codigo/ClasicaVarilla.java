// @mostrar
List<Integer> corta(int[] precios) { // precios[k]: lo que vale un trozo de k + 1 metros
    int n = precios.length;
    int[] mejor = new int[n + 1], primero = new int[n + 1];
    for (int largo = 1; largo <= n; largo++) {
        for (int t = 1; t <= largo; t++) {
            int valor = precios[t - 1] + mejor[largo - t];
            if (valor > mejor[largo]) {
                mejor[largo] = valor;
                primero[largo] = t; // se apunta el primer corte
            }
        }
    }
    var salida = new ArrayList<Integer>(List.of(mejor[n]));
    for (int queda = n; queda > 0; queda -= primero[queda]) salida.add(primero[queda]);
    return salida;
}
// @fin

void main() {
    var ps = new int[]{1, 5, 8, 9, 10, 17, 17, 20};
    IO.println(corta(ps).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
