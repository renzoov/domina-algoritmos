int[] xs = [1, 2, 3];
Console.WriteLine($"{UnaVez(xs, 4)} {SinLimite(xs, 4)} {ConOrden(xs, 4)}");

// @mostrar
static int UnaVez(int[] xs, int meta)
{
    var d = new int[meta + 1];
    d[0] = 1;
    foreach (int x in xs)
        for (int s = meta; s >= x; s--) d[s] += d[s - x]; // de mayor a menor: cada x se usa una vez
    return d[meta];
}

static int SinLimite(int[] xs, int meta)
{
    var d = new int[meta + 1];
    d[0] = 1;
    foreach (int x in xs)
        for (int s = x; s <= meta; s++) d[s] += d[s - x]; // de menor a mayor: x se puede repetir
    return d[meta];
}

static int ConOrden(int[] xs, int meta)
{
    var d = new int[meta + 1];
    d[0] = 1;
    for (int s = 1; s <= meta; s++) // las sumas, por fuera
        foreach (int x in xs)
            if (x <= s) d[s] += d[s - x]; // cualquiera puede ser el último
    return d[meta];
}
// @fin
