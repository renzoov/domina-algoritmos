Console.WriteLine(Potencia(3, 13));
Console.WriteLine(Potencia(2, 20));

// @mostrar
static long Potencia(long b, int n)
{
    if (n == 0) return 1;
    long mitad = Potencia(b, n / 2); // una sola llamada
    long cuadrado = mitad * mitad;
    return n % 2 == 1 ? cuadrado * b : cuadrado; // impar: falta una
}
// @fin
