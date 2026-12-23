var t = new Trie(["sol", "sola"]);
Console.WriteLine(t.Nodos());
t.Borrar("sola");
Console.WriteLine(t.Nodos());
t.Borrar("sol");
Console.WriteLine(t.Nodos());

// @mostrar
class Nodo
{
    public Dictionary<char, Nodo> Hijos = [];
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

    public void Borrar(string palabra)
    {
        bool Quita(Nodo n, int i) // ¿ya no hace falta este nodo?
        {
            if (i == palabra.Length) n.Fin = false;
            else
            {
                if (!n.Hijos.TryGetValue(palabra[i], out Nodo? h)) return false; // la palabra no estaba
                if (Quita(h, i + 1)) n.Hijos.Remove(palabra[i]);
            }
            return !n.Fin && n.Hijos.Count == 0;
        }
        Quita(raiz, 0);
    }

    public int Nodos() => Cuenta(raiz); // sin contar la raíz

    static int Cuenta(Nodo n) => n.Hijos.Values.Sum(h => 1 + Cuenta(h));
}
// @fin
