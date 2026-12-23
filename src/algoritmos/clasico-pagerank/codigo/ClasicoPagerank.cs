int[][] g = [[1, 2], [2], [0], [2]];
Console.WriteLine(string.Join(" ", Importancia(g)));

// @mostrar
static int[] Importancia(int[][] enlaces)
{
    int n = enlaces.Length;
    int[] todas = [.. Enumerable.Range(0, n)];
    var peso = new double[n];
    Array.Fill(peso, 1.0 / n); // al empezar, todas igual
    for (int vuelta = 0; vuelta < 50; vuelta++)
    {
        var nuevo = new double[n];
        Array.Fill(nuevo, 0.15 / n); // quien se cansa salta a cualquiera
        for (int pagina = 0; pagina < n; pagina++)
        {
            int[] destinos = enlaces[pagina].Length > 0 ? enlaces[pagina] : todas; // sin enlaces: a cualquiera
            foreach (int v in destinos) nuevo[v] += 0.85 * peso[pagina] / destinos.Length;
        }
        peso = nuevo;
    }
    return [.. peso.Select(p => (int)Math.Round(100 * p))];
}
// @fin
