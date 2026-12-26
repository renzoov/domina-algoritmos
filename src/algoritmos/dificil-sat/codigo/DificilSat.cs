var r = Resuelve(4, [[1, 2], [-1, 3], [-3, 4], [-2, 4], [-1, -4]])!;
Console.WriteLine(string.Join(" ", r.Select(v => v ? 1 : 0)));
Console.WriteLine(Resuelve(3, [[1, 2], [-1, 3], [-2, 3], [-3]]) != null ? "si" : "no");

// @mostrar
static bool Cumple(int[][] formula, bool[] valores) => // cada grupo necesita al menos un acierto
    formula.All(grupo => grupo.Any(x => valores[Math.Abs(x) - 1] == x > 0));

static bool[]? Resuelve(int n, int[][] formula)
{
    for (int m = 0; m < 1 << n; m++) // todas las combinaciones de sí y no
    {
        var valores = Enumerable.Range(0, n).Select(i => (m >> i & 1) == 1).ToArray();
        if (Cumple(formula, valores)) return valores;
    }
    return null;
}
// @fin
