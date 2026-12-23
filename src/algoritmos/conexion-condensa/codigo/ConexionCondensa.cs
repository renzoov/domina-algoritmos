int[][] g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];
int[] c = [0, 0, 0, 1, 1, 1, 2, 2];
Console.WriteLine(string.Join(" ", Condensa(g, c)));

// @mostrar
static IEnumerable<string> Condensa(int[][] red, int[] grupo)
{
    List<string> flechas = [];
    for (int a = 0; a < red.Length; a++)
    {
        foreach (int b in red[a])
        {
            if (grupo[a] != grupo[b]) flechas.Add($"{grupo[a]}-{grupo[b]}"); // las de dentro sobran
        }
    }
    return flechas.Distinct(); // cada una, una vez
}
// @fin
