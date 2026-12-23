Console.WriteLine(EnBits(-5));
Console.WriteLine(ConSigno(251));

// @mostrar
static string EnBits(int x) // en 8 bits
{
    return (x & 0xFF).ToString("b8"); // & 0xFF: solo los 8 últimos
}

static int ConSigno(int b) // de 0 a 255 → de -128 a 127
{
    return (sbyte)b; // sbyte es el byte con signo
}
// @fin
