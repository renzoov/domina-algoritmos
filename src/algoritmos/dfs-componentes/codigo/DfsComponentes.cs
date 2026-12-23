int[][] g = [[1, 2], [0, 2], [0, 1, 3], [2], [5], [4, 6], [5], [], []];
Console.WriteLine(string.Join(" ", Componentes(g)));

// @mostrar
static int[] Componentes(int[][] red)
{
    var grupo = new int[red.Length];
    Array.Fill(grupo, -1); // -1: todavía sin grupo
    int k = 0;
    for (int inicio = 0; inicio < red.Length; inicio++)
    {
        if (grupo[inicio] != -1) continue; // ya lo alcanzó otro
        grupo[inicio] = k;
        var pila = new Stack<int>([inicio]);
        while (pila.Count > 0) // todo lo que se alcanza es del grupo k
        {
            foreach (int v in red[pila.Pop()])
            {
                if (grupo[v] != -1) continue;
                grupo[v] = k;
                pila.Push(v);
            }
        }
        k++;
    }
    return grupo;
}
// @fin
