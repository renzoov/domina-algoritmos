(int, int, int)[] a = [(0, 1, 3), (1, 2, 2), (2, 3, 1), (0, 2, 8), (3, 0, 4)];
var t = new Distancias(4, a);
Console.WriteLine(t.Entre(0, 3));
Console.WriteLine(t.Entre(2, 1));

// @mostrar
class Distancias
{
    const int Infinito = 1_000_000_000; // sumar dos no se sale del int
    readonly int[,] d;

    public Distancias(int n, (int, int, int)[] aristas)
    {
        d = new int[n, n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) d[i, j] = i == j ? 0 : Infinito;
        foreach (var (a, b, peso) in aristas) d[a, b] = Math.Min(d[a, b], peso);
        for (int k = 0; k < n; k++) // ahora también se puede pasar por k
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                    d[i, j] = Math.Min(d[i, j], d[i, k] + d[k, j]);
    }

    public int Entre(int a, int b) => d[a, b];
}
// @fin
