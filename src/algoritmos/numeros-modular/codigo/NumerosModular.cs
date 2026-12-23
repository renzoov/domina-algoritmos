Console.WriteLine(Resta(3, 8, 12));
Console.WriteLine(Inverso(3, 11));

// @mostrar
static long Resta(long a, long b, long m)
{
    return ((a - b) % m + m) % m; // el resto puede salir negativo: se suma una vuelta
}

static long Inverso(long a, long m)
{
    (long r, long r2) = (m, a % m); // los restos de Euclides
    (long t, long t2) = (0, 1); // cuántas veces a hay en cada resto
    while (r2 != 0)
    {
        long q = r / r2;
        (r, r2) = (r2, r - q * r2);
        (t, t2) = (t2, t - q * t2);
    }
    return (t + m) % m; // solo si el último resto, r, es 1
}
// @fin
