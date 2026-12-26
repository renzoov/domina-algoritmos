var son = Enumerable.Range(0, 6).Select(_ => new bool[6]).ToArray();
foreach (var (a, b) in new[] { (0, 1), (0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 5) }) son[a][b] = son[b][a] = true;
Console.WriteLine(string.Join(" ", TodosAmigos(son, 3)!));
Console.WriteLine(string.Join(" ", NadieSeConoce(son, 2)!));

// @mostrar
static int[]? TodosAmigos(bool[][] son, int k) // un grupo de k en el que todos se conocen
{
    for (int m = 0; m < 1 << son.Length; m++)
    {
        var g = Enumerable.Range(0, son.Length).Where(i => (m >> i & 1) == 1).ToArray();
        if (g.Length == k && g.All(a => g.All(b => a == b || son[a][b]))) return g;
    }
    return null;
}

static int[]? NadieSeConoce(bool[][] son, int k) => // no se resuelve: se traduce
    TodosAmigos([.. son.Select(fila => fila.Select(x => !x).ToArray())], k);
// @fin
