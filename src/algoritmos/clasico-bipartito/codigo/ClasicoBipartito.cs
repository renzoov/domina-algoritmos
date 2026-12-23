int[][] g = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]];
Console.WriteLine(string.Join(" ", Equipos(g)));

// @mostrar
static List<int> Equipos(int[][] red)
{
    var lado = new int[red.Length];
    Array.Fill(lado, -1);
    for (int inicio = 0; inicio < red.Length; inicio++) // por si hay varios trozos
    {
        if (lado[inicio] != -1) continue;
        lado[inicio] = 0;
        var cola = new Queue<int>([inicio]);
        while (cola.TryDequeue(out int x))
        {
            foreach (int v in red[x])
            {
                if (lado[v] == lado[x]) return []; // dos vecinos en el mismo equipo
                if (lado[v] != -1) continue;
                lado[v] = 1 - lado[x]; // el equipo contrario
                cola.Enqueue(v);
            }
        }
    }
    return [.. lado];
}
// @fin
