var g = new Matriz(5);
g.Une(0, 1);
g.Une(0, 2);
g.Une(1, 2);
g.Une(1, 3);
g.Une(3, 4);
Console.WriteLine(g.Hay(1, 3) ? "si" : "no");
Console.WriteLine(g.Hay(1, 4) ? "si" : "no");
Console.WriteLine(g.Grado(1));

// @mostrar
class Matriz(int n)
{
    readonly bool[,] m = new bool[n, n]; // una fila por nodo

    public void Une(int a, int b) => m[a, b] = m[b, a] = true; // en los dos sentidos

    public bool Hay(int a, int b) => m[a, b];

    public int Grado(int a) // hay que mirar la fila entera
    {
        int c = 0;
        for (int b = 0; b < n; b++) if (m[a, b]) c++;
        return c;
    }
}
// @fin
