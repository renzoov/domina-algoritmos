int[][] calles = [[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]];
Console.WriteLine($"{(Bastan(calles, 2) ? "si" : "no")} {(Bastan(calles, 3) ? "si" : "no")}");

// @mostrar
static bool Bastan(int[][] calles, int k)
{
    if (calles.Length == 0) return true; // todas vigiladas
    if (k == 0) return false;
    return calles[0].Any(x => Bastan([.. calles.Where(c => !c.Contains(x))], k - 1)); // una punta u otra
}
// @fin
