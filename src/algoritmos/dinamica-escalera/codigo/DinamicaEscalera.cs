int[] xs = [1, 2];
int[] ys = [1, 2, 3];
Console.WriteLine(Escalera(8, xs));
Console.WriteLine(Escalera(8, ys));

// @mostrar
static long Escalera(int n, int[] saltos)
{
    var maneras = new long[n + 1];
    maneras[0] = 1; // al suelo se llega de una manera
    for (int i = 1; i <= n; i++)
    {
        foreach (int s in saltos)
        {
            if (s <= i) maneras[i] += maneras[i - s]; // el último salto fue de s
        }
    }
    return maneras[n];
}
// @fin
