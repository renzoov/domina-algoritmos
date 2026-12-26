// @mostrar
int mejorSuma(int[] xs, int k) {
    int suma = 0;
    for (int i = 0; i < k; i++) suma += xs[i]; // la primera ventana, entera
    int mejor = suma;
    for (int i = k; i < xs.length; i++) {
        suma += xs[i] - xs[i - k]; // entra uno y sale otro
        mejor = Math.max(mejor, suma);
    }
    return mejor;
}
// @fin

void main() {
    IO.println(mejorSuma(new int[]{2, 1, 5, 1, 3, 2}, 3));
}
