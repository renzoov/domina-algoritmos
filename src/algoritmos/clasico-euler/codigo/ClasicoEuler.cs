int[][] g = [[0, 1, 1, 1, 0], [1, 0, 1, 1, 0], [1, 1, 0, 1, 1], [1, 1, 1, 0, 1], [0, 0, 1, 1, 0]];
Console.WriteLine(string.Join(" ", Recorrido(g)));

// @mostrar
static List<int> Recorrido(int[][] lineas) // lineas[a][b]: cuántas unen a con b
{
    int[][] quedan = [.. lineas.Select(fila => fila.ToArray())];
    int[] impares = [.. Enumerable.Range(0, lineas.Length).Where(x => lineas[x].Sum() % 2 == 1)];
    if (impares.Length > 2) return []; // imposible
    var pila = new Stack<int>([impares.FirstOrDefault()]);
    List<int> camino = [];
    while (pila.TryPeek(out int x))
    {
        int v = Array.FindIndex(quedan[x], c => c > 0);
        if (v == -1)
        {
            camino.Add(pila.Pop()); // sin salida: se apunta y se retrocede
            continue;
        }
        quedan[x][v]--; // se borra la línea en los dos sentidos
        quedan[v][x]--;
        pila.Push(v);
    }
    return camino;
}
// @fin
