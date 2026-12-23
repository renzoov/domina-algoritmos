int[] xs = [7, 5, 4, 2];
int[] ys = [7, 5, 4];
Console.WriteLine(Mitades(xs) ? "si" : "no");
Console.WriteLine(Mitades(ys) ? "si" : "no");

// @mostrar
static bool Mitades(int[] xs)
{
    int total = xs.Sum();
    if (total % 2 == 1) return false; // impar: imposible
    int meta = total / 2;
    var sePuede = new bool[meta + 1];
    sePuede[0] = true; // al principio, solo la suma 0
    foreach (int x in xs)
    {
        for (int s = meta; s >= x; s--) // de derecha a izquierda
        {
            if (sePuede[s - x]) sePuede[s] = true;
        }
    }
    return sePuede[meta];
}
// @fin
