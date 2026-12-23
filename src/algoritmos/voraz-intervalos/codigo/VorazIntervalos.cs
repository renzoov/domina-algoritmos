int[][] xs = [[8, 10], [1, 3], [4, 5], [14, 16], [2, 6], [9, 12]];
Console.WriteLine(string.Join(" ", Une(xs)));

// @mostrar
static IEnumerable<string> Une(int[][] ratos)
{
    List<int[]> unidos = [];
    foreach (var r in ratos.OrderBy(r => r[0])) // por su inicio
    {
        if (unidos.Count > 0 && r[0] <= unidos[^1][1]) unidos[^1][1] = Math.Max(unidos[^1][1], r[1]); // se pega
        else unidos.Add([r[0], r[1]]); // hay un hueco: rato nuevo
    }
    return unidos.Select(r => $"{r[0]}-{r[1]}");
}
// @fin
