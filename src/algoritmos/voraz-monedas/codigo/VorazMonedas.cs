int[] xs = [50, 20, 10, 5, 2, 1];
int[] ys = [4, 3, 1];
Console.WriteLine(string.Join(" ", Cambio(xs, 88)));
Console.WriteLine(string.Join(" ", Cambio(ys, 6)));

// @mostrar
static List<int> Cambio(int[] monedas, int falta) // monedas de mayor a menor
{
    List<int> devueltas = [];
    foreach (int m in monedas)
    {
        while (falta >= m) // mientras quepa la más grande
        {
            devueltas.Add(m);
            falta -= m;
        }
    }
    return devueltas;
}
// @fin
