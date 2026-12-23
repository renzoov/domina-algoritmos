var s = new SumasPrefijo([3, 1, 4, 1, 5, 9, 2, 6]);
Console.WriteLine(s.Suma(2, 5));
Console.WriteLine(s.Suma(0, 7));

// @mostrar
class SumasPrefijo
{
    readonly long[] p; // p[i]: suma de los i primeros

    public SumasPrefijo(int[] xs)
    {
        p = new long[xs.Length + 1];
        for (int i = 0; i < xs.Length; i++) p[i + 1] = p[i] + xs[i];
    }

    public long Suma(int a, int b) => p[b + 1] - p[a]; // de a hasta b, los dos incluidos
}
// @fin
