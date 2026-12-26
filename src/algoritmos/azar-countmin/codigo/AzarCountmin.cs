var c = new CountMin(6);
foreach (string x in "sol sol mar sol luz mar sol pez rio sol flor mar".Split(' ')) c.Pasa(x);
Console.WriteLine(string.Join(" ", new[] { "sol", "mar", "luz", "nube" }.Select(c.Veces)));

// @mostrar
class CountMin(int ancho)
{
    static readonly long[] Mezclas = [48271, 69621, 16807];
    readonly int[][] cuentas = [.. Mezclas.Select(_ => new int[ancho])];

    static long Mezcla(string texto) // un hash de 31 bits, bien revuelto
    {
        long h = 2026;
        foreach (char letra in texto) h = (h * 48271 + letra) % 2147483647;
        for (int i = 0; i < 3; i++) h = (h ^ (h >> 15)) * 48271 % 2147483647;
        return h;
    }

    long Casilla(string x, int f) => Mezcla(x) * Mezclas[f] % 2147483647 % ancho; // cada fila mezcla a su manera

    public void Pasa(string x)
    {
        for (int f = 0; f < cuentas.Length; f++) cuentas[f][Casilla(x, f)]++;
    }

    public int Veces(string x) => cuentas.Select((fila, f) => fila[Casilla(x, f)]).Min(); // la menos mezclada con otros
}
// @fin
