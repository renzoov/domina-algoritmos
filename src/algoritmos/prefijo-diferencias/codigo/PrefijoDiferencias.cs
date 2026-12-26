Console.WriteLine(string.Join(" ", Aplica(6, [(1, 3, 2), (2, 5, 3), (0, 1, -1)])));

// @mostrar
static int[] Aplica(int n, (int Desde, int Hasta, int X)[] cambios)
{
    var d = new int[n + 1]; // un hueco más, para los que llegan al final
    foreach (var (desde, hasta, x) in cambios)
    {
        d[desde] += x; // aquí empieza
        d[hasta + 1] -= x; // aquí ya no
    }
    for (int i = 1; i < n; i++) d[i] += d[i - 1]; // sumas de prefijos: cada uno, con todo lo anterior
    return d[..n];
}
// @fin
