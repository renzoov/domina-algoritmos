Console.WriteLine(CuentaUnos(44));
Console.WriteLine(CuentaUnos(255));

// @mostrar
static int CuentaUnos(int x) // ya hecho: int.PopCount(x)
{
    int unos = 0;
    while (x != 0)
    {
        x &= x - 1; // apaga el último 1
        unos++;
    }
    return unos;
}
// @fin
