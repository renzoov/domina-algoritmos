var c = new Conjuntos(5);
c.Une(0, 1);
c.Une(0, 2);
c.Une(0, 3);
c.Une(0, 4);
Console.WriteLine(c.Ramas(4));
Console.WriteLine(c.Ramas(0));

// @mostrar
class Conjuntos(int n)
{
    readonly int[] padre = [.. Enumerable.Range(0, n)];
    readonly int[] rango = new int[n]; // altura del árbol de cada raíz

    int Raiz(int x)
    {
        while (padre[x] != x) x = padre[x];
        return x;
    }

    public void Une(int a, int b)
    {
        (a, b) = (Raiz(a), Raiz(b));
        if (a == b) return;
        if (rango[a] < rango[b]) (a, b) = (b, a); // que «a» sea la más alta
        padre[b] = a; // la baja cuelga de la alta
        if (rango[a] == rango[b]) rango[a]++; // solo crece si empatan
    }

    public int Ramas(int x)
    {
        int c = 0;
        for (; padre[x] != x; x = padre[x]) c++;
        return c;
    }
}
// @fin
