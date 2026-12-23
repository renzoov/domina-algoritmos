var t = new Trie();
t.Insertar("casa");
t.Insertar("caso");
t.Insertar("sol");
Console.WriteLine(t.Esta("caso") ? "si" : "no");
Console.WriteLine(t.Esta("cas") ? "si" : "no");
Console.WriteLine(t.Esta("sola") ? "si" : "no");

// @mostrar
class Nodo
{
    public Dictionary<char, Nodo> Hijos = []; // letra -> nodo
    public bool Fin; // ¿termina aquí una palabra?
}

class Trie
{
    readonly Nodo raiz = new();

    public void Insertar(string palabra)
    {
        Nodo n = raiz;
        foreach (char letra in palabra)
        {
            n.Hijos.TryAdd(letra, new Nodo());
            n = n.Hijos[letra];
        }
        n.Fin = true;
    }

    public bool Esta(string palabra)
    {
        Nodo n = raiz;
        foreach (char letra in palabra)
        {
            if (!n.Hijos.TryGetValue(letra, out Nodo? h)) return false; // no sigue ningún camino
            n = h;
        }
        return n.Fin; // ¿palabra o solo prefijo?
    }
}
// @fin
