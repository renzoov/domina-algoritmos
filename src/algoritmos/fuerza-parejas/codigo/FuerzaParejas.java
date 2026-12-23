// @mostrar
List<Integer> pareja(int[] numeros, int objetivo) {
    for (int i = 0; i < numeros.length; i++) {
        for (int j = i + 1; j < numeros.length; j++) { // solo hacia la derecha: sin repetir parejas
            if (numeros[i] + numeros[j] == objetivo) return List.of(numeros[i], numeros[j]);
        }
    }
    return List.of(); // se probaron todas: no existe
}
// @fin

void main() {
    var xs = new int[]{2, 9, 5, 1, 7, 4};
    IO.println(pareja(xs, 12).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
