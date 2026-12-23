var tabla = new Combinaciones(1000);
Console.WriteLine(tabla.Cuantas(5, 2));
Console.WriteLine(tabla.Cuantas(1000, 500));

// @mostrar
class Combinaciones
{
    private const long M = 1_000_000_007;
    private readonly long[] fact, inv;

    public Combinaciones(int n)
    {
        fact = new long[n + 1];
        inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
        long r = 1, b = fact[n];
        for (long e = M - 2; e > 0; e >>= 1, b = b * b % M)
        {
            if ((e & 1) == 1) r = r * b % M; // un solo inverso con potencia
        }
        inv[n] = r;
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M; // los demás, hacia atrás
    }

    public long Cuantas(int n, int k)
    {
        if (k < 0 || k > n) return 0;
        return fact[n] * inv[k] % M * inv[n - k] % M;
    }
}
// @fin
