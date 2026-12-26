var r = new Red();
r.Sigue("ana", "luis");
r.Sigue("ana", "eva");
foreach (var (q, t) in new[] { ("luis", "m1"), ("eva", "m2"), ("sara", "m3"), ("luis", "m4"), ("ana", "m5") }) r.Publica(q, t);
Console.WriteLine(string.Join(" ", r.Linea("ana", 3)));

// @mostrar
class Red
{
    int reloj = 0;
    readonly Dictionary<string, List<(int Momento, string Texto)>> mensajes = []; // en orden
    readonly Dictionary<string, HashSet<string>> siguen = [];

    public void Sigue(string a, string b)
    {
        if (!siguen.ContainsKey(a)) siguen[a] = [];
        siguen[a].Add(b);
    }

    public void Publica(string quien, string texto)
    {
        if (!mensajes.ContainsKey(quien)) mensajes[quien] = [];
        mensajes[quien].Add((++reloj, texto));
    }

    public List<string> Linea(string quien, int k)
    {
        var cabezas = new PriorityQueue<(List<(int Momento, string Texto)> Xs, int I), int>();
        foreach (var x in siguen.GetValueOrDefault(quien, []).Append(quien).Distinct())
            if (mensajes.TryGetValue(x, out var xs))
                cabezas.Enqueue((xs, xs.Count - 1), -xs[^1].Momento); // con el signo cambiado, sale el más nuevo
        var sale = new List<string>();
        while (sale.Count < k && cabezas.TryDequeue(out var c, out _))
        {
            sale.Add(c.Xs[c.I].Texto);
            if (c.I > 0) cabezas.Enqueue((c.Xs, c.I - 1), -c.Xs[c.I - 1].Momento); // el anterior de la misma
        }
        return sale;
    }
}
// @fin
