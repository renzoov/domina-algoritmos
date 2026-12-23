var t = new Trie(["sol", "caso", "cama", "casa"]);
Console.WriteLine(string.Join(" ", t.Completar("ca", 2)));

// @mostrar
class Nodo
{
    public SortedDictionary<char, Nodo> Hijos = []; // en orden alfabético
    public bool Fin;
}

class Trie
{
    readonly Nodo raiz = new();

    public Trie(string[] palabras)
    {
        foreach (string palabra in palabras)
        {
            Nodo n = raiz;
            foreach (char letra in palabra)
            {
                n.Hijos.TryAdd(letra, new Nodo());
                n = n.Hijos[letra];
            }
            n.Fin = true;
        }
    }

    public List<string> Completar(string prefijo, int limite)
    {
        List<string> sale = [];
        Nodo n = raiz;
        foreach (char letra in prefijo) // 1. bajar hasta el prefijo
        {
            if (!n.Hijos.TryGetValue(letra, out Nodo? h)) return sale;
            n = h;
        }
        void Recorre(Nodo n, string palabra) // 2. recorrer lo que cuelga
        {
            if (sale.Count == limite) return;
            if (n.Fin) sale.Add(palabra);
            foreach (var (letra, h) in n.Hijos) Recorre(h, palabra + letra);
        }
        Recorre(n, prefijo);
        return sale;
    }
}
// @fin
