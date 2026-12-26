long p = 23, g = 5; // públicos: los conoce todo el mundo
long secretoAna = 6, secretoLuis = 15; // no salen nunca de casa
long enviaAna = Potencia(g, secretoAna, p), enviaLuis = Potencia(g, secretoLuis, p); // esto sí se ve pasar
Console.WriteLine($"{enviaAna} {enviaLuis}");
Console.WriteLine($"{Potencia(enviaLuis, secretoAna, p)} {Potencia(enviaAna, secretoLuis, p)}");

// @mostrar
static long Potencia(long b, long exp, long p) // b^exp, y el resto entre p
{
    long sale = 1;
    while (exp > 0)
    {
        if (exp % 2 == 1) sale = sale * b % p;
        b = b * b % p;
        exp /= 2;
    }
    return sale;
}
// @fin
