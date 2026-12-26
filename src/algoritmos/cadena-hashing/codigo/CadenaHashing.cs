var x = new Huellas("banana");
Console.WriteLine(x.Tramo(1, 4) == x.Tramo(3, 6) ? "si" : "no");
Console.WriteLine(x.Tramo(0, 3) == x.Tramo(1, 4) ? "si" : "no");

// @mostrar
class Huellas
{
    const long Base = 256, M = 1_000_003;
    readonly long[] h, pot; // h[i]: huella de las i primeras letras

    public Huellas(string t)
    {
        h = new long[t.Length + 1];
        pot = new long[t.Length + 1];
        pot[0] = 1;
        for (int i = 0; i < t.Length; i++)
        {
            h[i + 1] = (h[i] * Base + t[i]) % M;
            pot[i + 1] = pot[i] * Base % M;
        }
    }

    // huella de t[i..j), sin mirar las letras
    public long Tramo(int i, int j) => (h[j] + M - h[i] * pot[j - i] % M) % M;
}
// @fin
