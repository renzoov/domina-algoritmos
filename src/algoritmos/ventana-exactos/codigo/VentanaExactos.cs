Console.WriteLine(Justo([1, 1, 2, 3, 3], 2));

// @mostrar
static int Hasta(int[] xs, int k) // tramos con k distintos o menos
{
    var dentro = new Dictionary<int, int>();
    int izq = 0, total = 0;
    for (int der = 0; der < xs.Length; der++)
    {
        dentro[xs[der]] = dentro.GetValueOrDefault(xs[der]) + 1;
        while (dentro.Count > k)
        {
            int x = xs[izq++];
            if (--dentro[x] == 0) dentro.Remove(x); // sin esto, seguiría contando
        }
        total += der - izq + 1; // los que acaban aquí
    }
    return total;
}

static int Justo(int[] xs, int k) => Hasta(xs, k) - Hasta(xs, k - 1); // exactamente k
// @fin
