int[] xs = [1, 2, 3, 4, 5, 6];
Console.WriteLine(string.Join(" ", Baraja(xs, 2026)));

// @mostrar
static int[] Baraja(int[] xs, long semilla) // en tu código: Random.Shared.Shuffle
{
    xs = [.. xs];
    for (int i = xs.Length - 1; i > 0; i--) // del final al principio
    {
        semilla = semilla * 48271 % 2147483647; // el siguiente número
        int j = (int)(semilla % (i + 1)); // un puesto de 0 a i
        (xs[i], xs[j]) = (xs[j], xs[i]);
    }
    return xs;
}
// @fin
