int[] xs = [7, 2, 9, 4, 1, 8, 6, 3];
Console.WriteLine(string.Join(" ", Extremos(xs, 0, 7)));

// @mostrar
static int[] Extremos(int[] xs, int desde, int hasta)
{
    if (desde == hasta) return [xs[desde], xs[desde]]; // un solo número: respuesta inmediata
    int medio = (desde + hasta) / 2; // 1. partir
    int[] a = Extremos(xs, desde, medio); // 2. resolver cada mitad
    int[] b = Extremos(xs, medio + 1, hasta);
    return [Math.Min(a[0], b[0]), Math.Max(a[1], b[1])]; // 3. juntar
}
// @fin
