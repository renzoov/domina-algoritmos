foreach (var s in Buscar("celar", "el", "la", "cela", "lar")) Console.WriteLine(s);

// @mostrar
static List<string> Buscar(string texto, params string[] palabras)
{
    var raiz = new Nodo();
    foreach (var p in palabras) // 1. un trie con todas
    {
        var n = raiz;
        foreach (char c in p)
        {
            if (!n.Hijos.ContainsKey(c)) n.Hijos[c] = new Nodo();
            n = n.Hijos[c];
        }
        n.Acaban.Add(p);
    }
    Nodo Sigue(Nodo? n, char c) // no sigue: al final más largo que sirva
    {
        while (n != null && !n.Hijos.ContainsKey(c)) n = n.Atras;
        return n == null ? raiz : n.Hijos[c];
    }
    var cola = new Queue<Nodo>([raiz]); // 2. los enlaces, por niveles
    while (cola.TryDequeue(out var n))
    {
        foreach (var (c, h) in n.Hijos)
        {
            h.Atras = Sigue(n.Atras, c);
            h.Acaban.AddRange(h.Atras.Acaban); // también acaban las de su enlace
            cola.Enqueue(h);
        }
    }
    var sale = new List<string>();
    var actual = raiz;
    for (int i = 0; i < texto.Length; i++) // 3. una sola pasada por el texto
    {
        actual = Sigue(actual, texto[i]);
        foreach (var p in actual.Acaban) sale.Add($"{p} en {i - p.Length + 1}");
    }
    return sale;
}

class Nodo
{
    public Dictionary<char, Nodo> Hijos = [];
    public Nodo? Atras;
    public List<string> Acaban = [];
}
// @fin
