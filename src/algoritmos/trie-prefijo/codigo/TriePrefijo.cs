var t = new Trie();
t.Insertar("casa");
t.Insertar("caso");
t.Insertar("cama");
t.Insertar("sol");
Console.WriteLine(t.Cuantas("ca"));
Console.WriteLine(t.Cuantas("cas"));
Console.WriteLine(t.Cuantas("mi"));

// @mostrar
class Nodo
{
    public Dictionary<char, Nodo> Hijos = [];
    public int Pasan; // cuántas palabras pasan por aquí
}

class Trie
{
    readonly Nodo raiz = new();

    public void Insertar(string palabra)
    {
        Nodo n = raiz;
        n.Pasan++;
        foreach (char letra in palabra)
        {
            n.Hijos.TryAdd(letra, new Nodo());
            n = n.Hijos[letra];
            n.Pasan++;
        }
    }

    public int Cuantas(string prefijo)
    {
        Nodo n = raiz;
        foreach (char letra in prefijo)
        {
            if (!n.Hijos.TryGetValue(letra, out Nodo? h)) return 0;
            n = h;
        }
        return n.Pasan; // no hace falta mirar más abajo
    }
}
// @fin
