// @mostrar
int masCorto(int[] xs, int meta) {
    int izq = 0, suma = 0, mejor = Integer.MAX_VALUE; // aún no hay ninguno
    for (int der = 0; der < xs.length; der++) {
        suma += xs[der];
        while (suma >= meta) { // mientras valga…
            mejor = Math.min(mejor, der - izq + 1); // …se apunta…
            suma -= xs[izq++]; // …y se intenta más corto
        }
    }
    return mejor == Integer.MAX_VALUE ? 0 : mejor;
}
// @fin

void main() {
    IO.println(masCorto(new int[]{1, 4, 2, 5, 1, 3}, 7));
    IO.println(masCorto(new int[]{1, 4, 2, 5, 1, 3}, 100));
}
