(int, int)[] cables = [(0, 1), (1, 2), (0, 2), (3, 4)];
Console.WriteLine($"{Grupos(5, cables)} {Mover(5, cables)}");

// @mostrar
static int Grupos(int n, (int, int)[] cables)
{
    var jefe = Enumerable.Range(0, n).ToArray(); // cada una manda en su grupo
    int Raiz(int v)
    {
        while (jefe[v] != v) v = jefe[v] = jefe[jefe[v]]; // de paso, acorta el camino
        return v;
    }
    int cuantos = n;
    foreach (var (a, b) in cables)
    {
        int x = Raiz(a), y = Raiz(b);
        if (x == y) continue;
        jefe[x] = y; // une dos grupos distintos
        cuantos--;
    }
    return cuantos;
}

static int Mover(int n, (int, int)[] cables) => cables.Length >= n - 1 ? Grupos(n, cables) - 1 : -1;
// @fin
