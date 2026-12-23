var g = new Red(5);
g.Une(0, 1);
g.Une(0, 2);
g.Une(1, 2);
g.Une(1, 3);
g.Une(3, 4);
Console.WriteLine(string.Join(" ", g.Vecinos(1)));
Console.WriteLine(string.Join(" ", g.Vecinos(4)));

// @mostrar
class Red
{
    readonly List<int>[] v; // una lista por nodo

    public Red(int n)
    {
        v = new List<int>[n];
        for (int i = 0; i < n; i++) v[i] = [];
    }

    public void Une(int a, int b) // en los dos sentidos
    {
        v[a].Add(b);
        v[b].Add(a);
    }

    public List<int> Vecinos(int a) => v[a]; // ya están juntos
}
// @fin
