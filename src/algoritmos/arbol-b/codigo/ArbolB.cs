var a = new ArbolB(3);
a.InsertarTodos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
Console.WriteLine(a.Niveles());
Console.WriteLine(a.Esta(7) ? "si" : "no");
Console.WriteLine(a.Esta(11) ? "si" : "no");

// @mostrar
class Nodo(List<int> claves, List<Nodo> hijos)
{
    public List<int> Claves = claves;
    public List<Nodo> Hijos = hijos; // vacía si es una hoja
}

class ArbolB(int maximo)
{
    Nodo raiz = new([], []);

    public void InsertarTodos(int[] xs)
    {
        foreach (int x in xs)
        {
            if (Mete(raiz, x) is var (clave, der)) raiz = new([clave], [raiz, der]); // un nivel más
        }
    }

    (int, Nodo)? Mete(Nodo n, int x)
    {
        int i = n.Claves.BinarySearch(x);
        if (i >= 0) return null; // ya estaba
        i = ~i; // dónde debería estar
        if (n.Hijos.Count == 0) n.Claves.Insert(i, x);
        else if (Mete(n.Hijos[i], x) is var (sube, nuevo)) // un hijo se ha dividido
        {
            n.Claves.Insert(i, sube);
            n.Hijos.Insert(i + 1, nuevo);
        }
        if (n.Claves.Count <= maximo) return null;
        int m = n.Claves.Count / 2, clave = n.Claves[m]; // dividir: sube la del medio
        Nodo der = new([.. n.Claves.Skip(m + 1)], [.. n.Hijos.Skip(m + 1)]);
        n.Claves = [.. n.Claves.Take(m)];
        n.Hijos = [.. n.Hijos.Take(m + 1)];
        return (clave, der);
    }

    public bool Esta(int x)
    {
        for (Nodo n = raiz; ;)
        {
            int i = n.Claves.BinarySearch(x);
            if (i >= 0) return true;
            if (n.Hijos.Count == 0) return false;
            n = n.Hijos[~i];
        }
    }

    public int Niveles()
    {
        int c = 1;
        for (Nodo n = raiz; n.Hijos.Count > 0; n = n.Hijos[0]) c++;
        return c;
    }
}
// @fin
