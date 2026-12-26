var (raiz, distintos) = TrieDeSufijos("banana");
Console.WriteLine(CuantasVeces(raiz, "ana"));
Console.WriteLine(CuantasVeces(raiz, "nab"));
Console.WriteLine(distintos);

// @mostrar
static (Nodo Raiz, int Distintos) TrieDeSufijos(string t)
{
    var raiz = new Nodo();
    int distintos = 0;
    for (int i = 0; i < t.Length; i++) // cada sufijo, como una palabra
    {
        var n = raiz;
        foreach (char c in t[i..])
        {
            if (!n.Hijos.ContainsKey(c))
            {
                n.Hijos[c] = new Nodo();
                distintos++; // un trozo que no había salido
            }
            n = n.Hijos[c];
            n.Veces++;
        }
    }
    return (raiz, distintos);
}

static int CuantasVeces(Nodo raiz, string patron)
{
    var n = raiz;
    foreach (char c in patron)
        if (!n.Hijos.TryGetValue(c, out n)) return 0;
    return n.Veces;
}

class Nodo
{
    public Dictionary<char, Nodo> Hijos = [];
    public int Veces; // cuántos sufijos pasan por aquí
}
// @fin
