int[][] g = [[1, 3], [0, 2, 3, 4], [1, 4], [0, 1, 4], [1, 2, 3]];
int[] p = [0, 2, 3, 1, 4];
int[] q = [1, 3, 4, 0, 2];
Console.WriteLine(string.Join(" ", Colorea(g, p)));
Console.WriteLine(string.Join(" ", Colorea(g, q)));

// @mostrar
static int[] Colorea(int[][] red, int[] orden)
{
    var color = new int[red.Length]; // 0: todavía sin color
    foreach (int x in orden)
    {
        var usados = red[x].Select(v => color[v]).ToHashSet(); // los de sus vecinos
        int k = 1;
        while (usados.Contains(k)) k++;
        color[x] = k; // el primero que esté libre
    }
    return color;
}
// @fin
