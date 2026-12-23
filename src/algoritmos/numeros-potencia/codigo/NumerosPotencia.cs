Console.WriteLine(Potencia(7, 13, 11));
Console.WriteLine(Potencia(2, 1000000, 1000000007));

// @mostrar
static long Potencia(long b, long n, long m) // ya hecho: BigInteger.ModPow
{
    long r = 1;
    b %= m;
    while (n > 0)
    {
        if ((n & 1) == 1) r = r * b % m; // este bit de n hace falta
        b = b * b % m; // la siguiente: al cuadrado
        n >>= 1;
    }
    return r;
}
// @fin
