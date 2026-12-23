Console.WriteLine(SinCuatro(2745));
Console.WriteLine(SinCuatro(1000000000));

// @mostrar
static long SinCuatro(long n)
{
    long libres = 0; // los que ya van por debajo del límite
    bool pegado = true; // si el límite sigue valiendo
    foreach (char letra in n.ToString())
    {
        int cifra = letra - '0';
        libres *= 9; // a los libres les vale cualquiera menos el 4
        if (pegado) libres += cifra > 4 ? cifra - 1 : cifra; // las menores que la del límite, sin el 4
        pegado = pegado && cifra != 4;
    }
    return pegado ? libres + 1 : libres; // el propio límite, si no lleva ningún 4
}
// @fin
