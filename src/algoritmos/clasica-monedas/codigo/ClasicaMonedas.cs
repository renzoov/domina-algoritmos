int[] ms = [1, 3, 4];
Console.WriteLine(Minimas(ms, 6));
Console.WriteLine(Maneras(ms, 6));

// @mostrar
static int Minimas(int[] monedas, int total) // -1 si no se puede
{
    var d = new int[total + 1];
    for (int i = 1; i <= total; i++)
    {
        d[i] = total + 1; // hace de «imposible»
        foreach (int m in monedas)
        {
            if (m <= i) d[i] = Math.Min(d[i], 1 + d[i - m]); // la última moneda fue m
        }
    }
    return d[total] <= total ? d[total] : -1;
}

static long Maneras(int[] monedas, int total)
{
    var d = new long[total + 1];
    d[0] = 1;
    foreach (int m in monedas) // primero las monedas: así 1+3 y 3+1 son la misma
    {
        for (int i = m; i <= total; i++) d[i] += d[i - m];
    }
    return d[total];
}
// @fin
