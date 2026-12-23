int[][] g = [[0, 3, 3, 0], [0, 0, 3, 3], [0, 0, 0, 3], [0, 0, 0, 0]];
Console.WriteLine(FlujoMaximo(g, 0, 3));

// @mostrar
static int FlujoMaximo(int[][] cabe, int inicio, int fin)
{
    int[][] resto = [.. cabe.Select(fila => fila.ToArray())]; // lo que aún cabe en cada sentido
    int Empuja(int nodo, int agua, HashSet<int> vistos)
    {
        if (nodo == fin) return agua;
        vistos.Add(nodo);
        for (int v = 0; v < resto.Length; v++)
        {
            if (resto[nodo][v] == 0 || vistos.Contains(v)) continue;
            int pasa = Empuja(v, Math.Min(agua, resto[nodo][v]), vistos);
            if (pasa == 0) continue;
            resto[nodo][v] -= pasa;
            resto[v][nodo] += pasa; // se podrá devolver
            return pasa;
        }
        return 0;
    }
    int total = 0;
    while (Empuja(inicio, int.MaxValue, []) is var pasa and > 0) total += pasa;
    return total;
}
// @fin
