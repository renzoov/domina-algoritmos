var c = new Conjuntos(6);
Console.WriteLine(c.Une(0, 1) ? "si" : "no");
Console.WriteLine(c.Une(1, 2) ? "si" : "no");
Console.WriteLine(c.Une(0, 2) ? "si" : "no");
Console.WriteLine(c.Tamano(2));
Console.WriteLine(c.Cuantos);

// @mostrar
class Conjuntos(int n)
{
    readonly int[] padre = [.. Enumerable.Range(0, n)];
    readonly int[] tam = [.. Enumerable.Repeat(1, n)]; // tamaño del grupo de cada raíz
    public int Cuantos { get; private set; } = n; // grupos que quedan

    int Raiz(int x)
    {
        while (padre[x] != x)
        {
            padre[x] = padre[padre[x]]; // colgar del abuelo
            x = padre[x];
        }
        return x;
    }

    public bool Une(int a, int b) // ¿ha unido algo?
    {
        (a, b) = (Raiz(a), Raiz(b));
        if (a == b) return false;
        if (tam[a] < tam[b]) (a, b) = (b, a);
        padre[b] = a; // el pequeño cuelga del grande
        tam[a] += tam[b];
        Cuantos--;
        return true;
    }

    public int Tamano(int x) => tam[Raiz(x)];
}
// @fin
