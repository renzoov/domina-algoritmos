foreach (double error in new[] { 0.01, 0.001 })
{
    var (bits, funciones) = Medidas(1000, error);
    Console.WriteLine($"{bits} {funciones}");
}
Console.WriteLine(string.Join(" ", Casillas(5, 7, 20, 4)));

// @mostrar
static (int Bits, int Funciones) Medidas(int elementos, double error)
{
    double ln2 = Math.Log(2);
    int bits = (int)Math.Ceiling(elementos * Math.Log(1 / error) / (ln2 * ln2));
    return (bits, (int)Math.Round((double)bits / elementos * ln2));
}

static IEnumerable<long> Casillas(long h1, long h2, int bits, int funciones) => // dos hashes bastan: los demás salen de ellos
    Enumerable.Range(0, funciones).Select(i => (h1 + i * h2) % bits);
// @fin
