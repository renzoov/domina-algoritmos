(int, int, int)[] a = [(1, 3, 2), (2, 1, -3), (0, 1, 4), (0, 2, 5)];
Console.WriteLine(string.Join(" ", Distancias(4, a, 0)));

// @mostrar
static int[] Distancias(int n, (int, int, int)[] aristas, int inicio)
{
    const int Infinito = int.MaxValue;
    var dist = new int[n];
    Array.Fill(dist, Infinito);
    dist[inicio] = 0;
    for (int ronda = 0; ronda < n; ronda++)
    {
        bool cambia = false;
        foreach (var (a, b, peso) in aristas)
        {
            if (dist[a] == Infinito || dist[a] + peso >= dist[b]) continue;
            dist[b] = dist[a] + peso;
            cambia = true;
        }
        if (!cambia) return dist; // una ronda sin mejoras: terminado
    }
    return []; // mejora en la ronda n: hay un ciclo negativo
}
// @fin
