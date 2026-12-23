int[][] g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]];
Console.WriteLine(string.Join(" ", Corte(g, 0, 5)));

// @mostrar
static List<string> Corte(int[][] cabe, int inicio, int fin)
{
    int n = cabe.Length;
    int[][] resto = [.. cabe.Select(fila => fila.ToArray())];
    bool Empuja(int nodo, HashSet<int> vistos) // manda un litro, si hay camino
    {
        vistos.Add(nodo);
        if (nodo == fin) return true;
        for (int v = 0; v < n; v++)
        {
            if (resto[nodo][v] == 0 || vistos.Contains(v) || !Empuja(v, vistos)) continue;
            resto[nodo][v]--;
            resto[v][nodo]++;
            return true;
        }
        return false;
    }
    HashSet<int> lado = [];
    while (Empuja(inicio, lado)) lado = [];
    List<string> cortadas = []; // en lado quedan los nodos a los que aún se llega
    for (int a = 0; a < n; a++)
    {
        for (int b = 0; b < n; b++) if (cabe[a][b] > 0 && lado.Contains(a) && !lado.Contains(b)) cortadas.Add($"{a}-{b}");
    }
    return cortadas;
}
// @fin
