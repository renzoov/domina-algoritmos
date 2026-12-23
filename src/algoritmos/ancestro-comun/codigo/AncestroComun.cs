var t = new Ancestros([-1, 0, 1, 2, 3, 4, 1, 6, 7]);
Console.WriteLine(t.Comun(5, 8));
Console.WriteLine(t.Comun(5, 3));
Console.WriteLine(t.Sube(5, 3));

// @mostrar
class Ancestros
{
    readonly int[] prof;
    readonly List<int[]> arr; // arr[k][v]: subir 2^k

    public Ancestros(int[] padres) // cada padre va antes que sus hijos
    {
        int n = padres.Length;
        prof = new int[n];
        for (int v = 1; v < n; v++) prof[v] = prof[padres[v]] + 1;
        arr = [[.. padres.Select(p => Math.Max(p, 0))]];
        for (int w = 1; w < n; w *= 2)
        {
            int[] u = arr[^1];
            arr.Add([.. u.Select(p => u[p])]);
        }
    }

    public int Sube(int v, int k)
    {
        for (int j = 0; j < arr.Count; j++)
            if ((k >> j & 1) == 1) v = arr[j][v]; // el bit j de k es 1
        return v;
    }

    public int Comun(int a, int b)
    {
        if (prof[a] < prof[b]) (a, b) = (b, a);
        a = Sube(a, prof[a] - prof[b]); // 1. igualar
        if (a == b) return a;
        for (int k = arr.Count - 1; k >= 0; k--) // 2. subir sin llegar a juntarse
            if (arr[k][a] != arr[k][b]) (a, b) = (arr[k][a], arr[k][b]);
        return arr[0][a]; // 3. el padre
    }
}
// @fin
