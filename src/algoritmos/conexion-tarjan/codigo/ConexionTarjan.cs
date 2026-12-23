int[][] g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];
Console.WriteLine(string.Join(" ", Grupos(g)));

// @mostrar
static int[] Grupos(int[][] red)
{
    int n = red.Length, reloj = 0, k = 0;
    int[] entra = new int[n], bajo = new int[n], grupo = new int[n];
    Array.Fill(grupo, -1);
    var pila = new Stack<int>();
    void Baja(int x)
    {
        entra[x] = bajo[x] = ++reloj;
        pila.Push(x);
        foreach (int v in red[x])
        {
            if (entra[v] == 0) // nuevo: se baja a él
            {
                Baja(v);
                bajo[x] = Math.Min(bajo[x], bajo[v]);
            }
            else if (grupo[v] == -1) bajo[x] = Math.Min(bajo[x], entra[v]); // sigue en la pila
        }
        if (bajo[x] != entra[x]) return;
        while (grupo[x] == -1) grupo[pila.Pop()] = k; // x es el principio de un grupo
        k++;
    }
    for (int x = 0; x < n; x++) if (entra[x] == 0) Baja(x);
    return grupo;
}
// @fin
