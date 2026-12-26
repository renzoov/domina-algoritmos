Console.WriteLine(Acepta("aab") ? "si" : "no");
Console.WriteLine(Acepta("aba") ? "si" : "no");
Console.WriteLine(Determinista());

// @mostrar
static SortedSet<int> Avanza(IEnumerable<int> estados, char c) // todos los sitios donde se puede estar
{
    var flechas = new Dictionary<(int, char), int[]>
    {
        [(0, 'a')] = [0, 1], [(0, 'b')] = [0], [(1, 'b')] = [2], // con la a, del 0 salen dos
    };
    return new(estados.SelectMany(e => flechas.GetValueOrDefault((e, c), [])));
}

static bool Acepta(string texto)
{
    var estados = new SortedSet<int> { 0 };
    foreach (char c in texto) estados = Avanza(estados, c);
    return estados.Contains(2); // basta con que uno acepte
}

static int Determinista() // cada conjunto distinto será un estado
{
    var vistos = new HashSet<string> { "0" };
    var porVer = new Stack<SortedSet<int>>([[0]]);
    while (porVer.TryPop(out var s))
        foreach (char c in "ab")
        {
            var t = Avanza(s, c);
            if (vistos.Add(string.Join(",", t))) porVer.Push(t);
        }
    return vistos.Count;
}
// @fin
