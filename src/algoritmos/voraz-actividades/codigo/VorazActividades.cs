int[][] xs = [[0, 6], [1, 4], [4, 8], [7, 9], [5, 11], [8, 12]];
Console.WriteLine(string.Join(" ", Elige(xs)));

// @mostrar
static List<string> Elige(int[][] charlas)
{
    List<string> elegidas = [];
    int libre = 0; // desde cuándo estás libre
    foreach (var c in charlas.OrderBy(c => c[1])) // la que antes acaba
    {
        if (c[0] < libre) continue;
        elegidas.Add($"{c[0]}-{c[1]}");
        libre = c[1];
    }
    return elegidas;
}
// @fin
