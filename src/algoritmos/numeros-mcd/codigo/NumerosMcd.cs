Console.WriteLine(Mcd(48, 18));
Console.WriteLine(Mcm(48, 18));

// @mostrar
static int Mcd(int a, int b)
{
    while (b != 0) (a, b) = (b, a % b); // el divisor y el resto
    return a;
}

static int Mcm(int a, int b)
{
    return a / Mcd(a, b) * b; // dividir antes, para que no crezca
}
// @fin
