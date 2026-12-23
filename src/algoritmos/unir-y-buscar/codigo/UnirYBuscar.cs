var c = new Conjuntos(6);
c.Une(0, 1);
c.Une(2, 3);
c.Une(1, 3);
Console.WriteLine(c.Juntos(0, 2) ? "si" : "no");
Console.WriteLine(c.Juntos(0, 5) ? "si" : "no");

// @mostrar
class Conjuntos(int n)
{
    readonly int[] padre = [.. Enumerable.Range(0, n)]; // cada uno, solo en su grupo

    public int Raiz(int x)
    {
        while (padre[x] != x) x = padre[x]; // la raíz es su propio padre
        return x;
    }

    public void Une(int a, int b) => padre[Raiz(a)] = Raiz(b);

    public bool Juntos(int a, int b) => Raiz(a) == Raiz(b);
}
// @fin
