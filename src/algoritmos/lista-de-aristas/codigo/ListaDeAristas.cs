(int, int)[] a = [(0, 1), (0, 2), (1, 2), (1, 3), (3, 4)];
Console.WriteLine(string.Join(" ", Grados(5, a)));

// @mostrar
static int[] Grados(int n, (int, int)[] aristas)
{
    var g = new int[n];
    foreach (var (a, b) in aristas) // cada arista cuenta para sus dos extremos
    {
        g[a]++;
        g[b]++;
    }
    return g;
}
// @fin
