// @mostrar
int masLargo(int[] xs, int limite) {
    int izq = 0, suma = 0, mejor = 0;
    for (int der = 0; der < xs.length; der++) {
        suma += xs[der]; // entra uno por la derecha
        while (suma > limite) suma -= xs[izq++]; // mientras no valga, sale uno por la izquierda
        mejor = Math.max(mejor, der - izq + 1); // aquí la ventana siempre vale
    }
    return mejor;
}
// @fin

void main() {
    IO.println(masLargo(new int[]{3, 1, 2, 1, 4, 1, 1}, 7));
}
