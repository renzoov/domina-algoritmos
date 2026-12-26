Console.WriteLine(string.Join(" ", new[] { 1000, 20000 }.Select(n => Distintos(Enumerable.Range(0, 2 * n).Select(i => $"visita{i % n}")))));

// @mostrar
static long Mezcla(string texto) // un hash de 31 bits, bien revuelto
{
    long h = 2026;
    foreach (char letra in texto) h = (h * 48271 + letra) % 2147483647;
    for (int i = 0; i < 3; i++) h = (h ^ (h >> 15)) * 48271 % 2147483647;
    return h;
}

static double Distintos(IEnumerable<string> visitas, int m = 256)
{
    var racha = new int[m];
    foreach (string v in visitas)
    {
        long h = Mezcla(v), grupo = h % m, resto = h / m;
        int r = Math.Min(24, 1 + System.Numerics.BitOperations.TrailingZeroCount(resto)); // ceros seguidos al final, más uno
        racha[grupo] = Math.Max(racha[grupo], r); // solo se guarda la mejor racha
    }
    double total = 0.7183 * m * m / racha.Sum(r => Math.Pow(2, -r));
    int vacios = racha.Count(r => r == 0);
    if (total <= 2.5 * m && vacios > 0) total = m * Math.Log((double)m / vacios); // con pocos, se cuentan los vacíos
    return Math.Round(total);
}
// @fin
