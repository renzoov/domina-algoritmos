Console.WriteLine(Karatsuba(1234, 5678));

// @mostrar
static long Karatsuba(long x, long y)
{
    if (x < 10 || y < 10) return x * y; // una cifra: tabla de multiplicar
    long corte = (long)Math.Pow(10, Math.Max(x, y).ToString().Length / 2);
    var (a, b) = Math.DivRem(x, corte); // x = a · corte + b
    var (c, d) = Math.DivRem(y, corte);
    long altas = Karatsuba(a, c);
    long bajas = Karatsuba(b, d);
    long medio = Karatsuba(a + b, c + d) - altas - bajas; // el tercer producto
    return altas * corte * corte + medio * corte + bajas;
}
// @fin
