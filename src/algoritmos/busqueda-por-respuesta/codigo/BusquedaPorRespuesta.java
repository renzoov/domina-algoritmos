// @mostrar
int horasCon(int[] pilas, int k) {
    int total = 0;
    for (int p : pilas) total += (p + k - 1) / k; // redondea hacia arriba
    return total;
}

int platosPorHora(int[] pilas, int horas) {
    int izq = 1, der = Arrays.stream(pilas).max().getAsInt();
    while (izq <= der) {
        int k = izq + (der - izq) / 2;
        if (horasCon(pilas, k) <= horas) der = k - 1; // llega: prueba con menos
        else izq = k + 1; // no llega: hace falta más
    }
    return izq;
}
// @fin

void main() {
    int[] pilas = {3, 6, 7, 10};
    IO.println(platosPorHora(pilas, 8));
    IO.println(platosPorHora(pilas, 4));
}
