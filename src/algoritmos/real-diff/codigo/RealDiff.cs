Console.WriteLine(string.Join("\n", Diff("pan leche huevos cafe".Split(' '), "pan huevos te cafe".Split(' '))));

// @mostrar
static List<string> Diff(string[] a, string[] b)
{
    // largo[i, j]: cuántas líneas comunes hay, en orden, desde a[i] y b[j]
    var largo = new int[a.Length + 1, b.Length + 1];
    for (int x = a.Length - 1; x >= 0; x--)
        for (int y = b.Length - 1; y >= 0; y--)
            largo[x, y] = a[x] == b[y] ? 1 + largo[x + 1, y + 1] : Math.Max(largo[x + 1, y], largo[x, y + 1]);
    int i = 0, j = 0;
    var sale = new List<string>();
    while (i < a.Length || j < b.Length)
    {
        if (i < a.Length && j < b.Length && a[i] == b[j])
        {
            sale.Add($"= {a[i++]}");
            j++;
        }
        else if (j == b.Length || i < a.Length && largo[i + 1, j] >= largo[i, j + 1])
            sale.Add($"- {a[i++]}"); // quitarla no pierde nada común
        else sale.Add($"+ {b[j++]}");
    }
    return sale;
}
// @fin
