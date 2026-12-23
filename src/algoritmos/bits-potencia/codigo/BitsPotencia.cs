Console.WriteLine(EsPotencia(64) ? "si" : "no");
Console.WriteLine(EsPotencia(40) ? "si" : "no");
Console.WriteLine(Siguiente(40));

// @mostrar
static bool EsPotencia(int x)
{
    return x > 0 && (x & (x - 1)) == 0; // un solo 1
}

static long Siguiente(int x) // la menor potencia de dos que llega a x
{
    long p = 1;
    while (p < x) p <<= 1; // el doble
    return p;
}
// @fin
