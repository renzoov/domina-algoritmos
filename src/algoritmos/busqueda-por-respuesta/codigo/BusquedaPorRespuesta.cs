int[] pilas = [3, 6, 7, 10];
Console.WriteLine(PlatosPorHora(pilas, 8));
Console.WriteLine(PlatosPorHora(pilas, 4));

// @mostrar
static int HorasCon(int[] pilas, int k) =>
    pilas.Sum(p => (p + k - 1) / k); // redondea hacia arriba

static int PlatosPorHora(int[] pilas, int horas)
{
    int izq = 1, der = pilas.Max();
    while (izq <= der)
    {
        int k = izq + (der - izq) / 2;
        if (HorasCon(pilas, k) <= horas) der = k - 1; // llega: prueba con menos
        else izq = k + 1; // no llega: hace falta más
    }
    return izq;
}
// @fin
