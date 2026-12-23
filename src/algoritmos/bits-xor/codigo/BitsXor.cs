int[] xs = [4, 7, 9, 7, 4];
Console.WriteLine(SinPareja(xs));

// @mostrar
static int SinPareja(int[] xs)
{
    int r = 0;
    foreach (int x in xs) r ^= x; // los iguales se anulan
    return r;
}
// @fin
