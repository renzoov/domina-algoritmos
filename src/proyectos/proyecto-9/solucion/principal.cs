// Red social: solución.
using System.Diagnostics;
using System.Globalization;
using System.Text;

static class Programa
{
    // @parte red
    // Un grafo sin dirección para las amistades y otro dirigido para los seguimientos
    class Red
    {
        public readonly SortedDictionary<string, SortedSet<string>> De = new(StringComparer.Ordinal); // persona -> conjunto de personas, en orden
        public readonly SortedDictionary<string, SortedSet<string>> SigueA = new(StringComparer.Ordinal);

        public void Persona(string a)
        {
            De.TryAdd(a, new(StringComparer.Ordinal));
            SigueA.TryAdd(a, new(StringComparer.Ordinal));
        }

        public void Amigos(string a, string b)
        {
            Persona(a);
            Persona(b);
            if (a == b) return; // nadie es amigo de sí mismo
            De[a].Add(b);
            De[b].Add(a);
        }

        public bool Fuera(string a, string b)
        {
            De[b].Remove(a);
            return De[a].Remove(b);
        }

        public void Sigue(string a, string b)
        {
            Persona(a);
            Persona(b);
            if (a != b) SigueA[a].Add(b);
        }
    }
    // @fin

    // @parte comunes
    // Recorre la lista corta y pregunta en la larga
    static List<string> Comunes(Red red, string a, string b)
    {
        var (corta, larga) = (red.De[a], red.De[b]);
        if (corta.Count > larga.Count) (corta, larga) = (larga, corta);
        return [.. corta.Where(larga.Contains)];
    }
    // @fin

    // @parte grados
    // Las personas de a hasta b por el camino más corto, o nada
    static List<string> Camino(Red red, string a, string b)
    {
        var viene = new Dictionary<string, string?> { [a] = null };
        var cola = new Queue<string>([a]);
        while (!viene.ContainsKey(b) && cola.TryDequeue(out var x))
        {
            foreach (var y in red.De[x]) if (viene.TryAdd(y, x)) cola.Enqueue(y);
        }
        if (!viene.ContainsKey(b)) return [];
        var sale = new List<string>();
        for (string? x = b; x is not null; x = viene[x]) sale.Add(x);
        sale.Reverse();
        return sale;
    }

    // Cuántas personas hay a 0, 1, 2… pasos
    static List<int> Alcance(Red red, string a)
    {
        HashSet<string> vistas = [a];
        var sale = new List<int>();
        for (List<string> ola = [a]; ola.Count > 0; ola = [.. ola.SelectMany(x => red.De[x]).Where(vistas.Add)]) sale.Add(ola.Count);
        return sale;
    }
    // @fin

    // Las n primeras por puntos. Si empatan, por orden alfabético
    static List<(string Quien, int Puntos)> Primeras(IEnumerable<KeyValuePair<string, int>> puntos, int n) =>
        [.. puntos.OrderByDescending(x => x.Value).ThenBy(x => x.Key, StringComparer.Ordinal).Take(n).Select(x => (x.Key, x.Value))];

    // @parte sugiere
    // Amigos de mis amigos, por cuántas amistades tenemos en común
    static List<(string Quien, int Puntos)> Sugiere(Red red, string a, int n)
    {
        var mias = red.De[a];
        return Primeras(mias.SelectMany(y => red.De[y]).Where(z => z != a && !mias.Contains(z)).CountBy(z => z), n);
    }
    // @fin

    // @parte grupos
    static List<List<string>> Grupos(Red red)
    {
        var jefe = red.De.Keys.ToDictionary(a => a);
        string Busca(string a)
        {
            while (jefe[a] != a) a = jefe[a] = jefe[jefe[a]];
            return a;
        }
        foreach (var (a, suyas) in red.De) foreach (var b in suyas) jefe[Busca(a)] = Busca(b);
        return [.. red.De.Keys.GroupBy(Busca).Select(g => g.ToList()).OrderByDescending(g => g.Count).ThenBy(g => g[0], StringComparer.Ordinal)];
    }
    // @fin

    // @parte puentes
    // Un DFS con pila. bajo[x]: lo más arriba que se llega desde x sin volver por donde se vino
    static List<string> Puentes(Red red)
    {
        Dictionary<string, int> entra = [], bajo = [];
        var sale = new List<string>();
        var pila = new Stack<(string X, string? Padre, IEnumerator<string> Quedan)>();
        void Llega(string x, string? padre)
        {
            entra[x] = bajo[x] = entra.Count;
            pila.Push((x, padre, red.De[x].GetEnumerator()));
        }
        foreach (var raiz in red.De.Keys)
        {
            if (!entra.ContainsKey(raiz)) Llega(raiz, null);
            while (pila.TryPeek(out var cima))
            {
                var (x, padre, quedan) = cima;
                if (quedan.MoveNext())
                {
                    string y = quedan.Current;
                    if (!entra.TryGetValue(y, out int turno)) Llega(y, x);
                    else if (y != padre) bajo[x] = Math.Min(bajo[x], turno);
                    continue;
                }
                pila.Pop();
                if (padre is null) continue;
                bajo[padre] = Math.Min(bajo[padre], bajo[x]);
                if (bajo[x] > entra[padre]) sale.Add(string.CompareOrdinal(x, padre) < 0 ? $"{x} {padre}" : $"{padre} {x}"); // de x no se sube más allá: es la única unión
            }
        }
        sale.Sort(StringComparer.Ordinal);
        return sale;
    }
    // @fin

    // @parte influyentes
    // Cada persona reparte sus puntos entre las que sigue. Un poco se reparte entre todas
    static Dictionary<string, double> Pagerank(Red red, int vueltas = 50, double salta = 0.15)
    {
        int n = red.SigueA.Count;
        var puntos = red.SigueA.Keys.ToDictionary(a => a, _ => 1.0 / n);
        for (int v = 0; v < vueltas; v++)
        {
            double sueltos = red.SigueA.Where(x => x.Value.Count == 0).Sum(x => puntos[x.Key]); // quien no sigue a nadie, reparte a todas
            var nuevos = puntos.Keys.ToDictionary(a => a, _ => salta / n + (1 - salta) * sueltos / n);
            foreach (var (a, suyas) in red.SigueA) foreach (var b in suyas) nuevos[b] += (1 - salta) * puntos[a] / suyas.Count;
            puntos = nuevos;
        }
        return puntos;
    }

    static List<(string Quien, int Puntos)> Influyentes(Red red, int n) =>
        Primeras(Pagerank(red).Select(x => KeyValuePair.Create(x.Key, (int)Math.Floor(1000 * x.Value + 0.5))), n);
    // @fin

    static long semilla;
    static int Dado(int tope) => (int)((semilla = semilla * 48271 % 2147483647) % tope);

    // @parte azar
    // Todas con todas, probando a pasar por cada persona. Lento y difícil de hacer mal
    static int[,] Distancias(Red red, string[] gente)
    {
        int n = gente.Length;
        var d = new int[n, n];
        for (int a = 0; a < n; a++) for (int b = 0; b < n; b++) d[a, b] = a == b ? 0 : red.De[gente[a]].Contains(gente[b]) ? 1 : 99;
        for (int k = 0; k < n; k++) for (int a = 0; a < n; a++) for (int b = 0; b < n; b++) d[a, b] = Math.Min(d[a, b], d[a, k] + d[k, b]);
        return d;
    }

    static string PruebaAzar(int n)
    {
        for (int vez = 0; vez < n; vez++)
        {
            var red = new Red();
            int cuantas = 2 + Dado(8);
            for (int i = 0; i < cuantas; i++) red.Persona($"p{i}");
            for (int k = Dado(2 * cuantas); k > 0; k--) red.Amigos($"p{Dado(cuantas)}", $"p{Dado(cuantas)}");
            string mal = Revisa(red);
            if (mal != "") return $"falla {mal}: {string.Join(", ", Amistades(red))}";
        }
        return "bien";
    }

    static List<string> Amistades(Red red) =>
        [.. red.De.SelectMany(x => x.Value.Where(b => string.CompareOrdinal(x.Key, b) < 0).Select(b => $"{x.Key} {b}"))];

    static string Revisa(Red red)
    {
        string[] gente = [.. red.De.Keys];
        var d = Distancias(red, gente);
        var juntos = new SortedSet<string>(StringComparer.Ordinal);
        for (int i = 0; i < gente.Length; i++)
        {
            string a = gente[i];
            string[] A(Func<int, bool> vale) => [.. gente.Where((_, j) => vale(d[i, j]))]; // las personas que están a esa distancia
            for (int j = 0; j < gente.Length; j++) if (Camino(red, a, gente[j]).Count != (d[i, j] < 99 ? d[i, j] + 1 : 0)) return "grados";
            if (Alcance(red, a).Index().Any(x => x.Item != A(m => m == x.Index).Length)) return "alcance";
            if (!Sugiere(red, a, 99).Order().SequenceEqual(A(m => m == 2).Select(b => (b, Comunes(red, a, b).Count)))) return "sugiere";
            juntos.Add(string.Join(' ', A(m => m < 99)));
        }
        if (!juntos.SetEquals(Grupos(red).Select(g => string.Join(' ', g)))) return "grupos";
        return Puentes(red).SequenceEqual(Amistades(red).Where(par => Parte(red, par.Split(' ')))) ? "" : "puentes";
    }

    // ¿Hay más grupos si se rompe esta amistad?
    static bool Parte(Red red, string[] par)
    {
        int antes = Grupos(red).Count;
        red.Fuera(par[0], par[1]);
        int despues = Grupos(red).Count;
        red.Amigos(par[0], par[1]);
        return despues > antes;
    }
    // @fin

    // @parte mide
    static string Mide(int n)
    {
        var red = new Red();
        for (int i = 0; i < n; i++) red.Persona($"p{i}");
        for (int k = 0; k < 5 * n; k++)
        {
            long a = Dado(n), b = Dado(n);
            red.Amigos($"p{a}", $"p{b}");
            red.Sigue($"p{a}", $"p{b * b / n}"); // los números bajos salen más: son las famosas
        }
        string Uno(string nombre, Func<object> hace)
        {
            var t = Stopwatch.StartNew();
            var r = hace();
            return $"{nombre}: {r}, {t.Elapsed.TotalMilliseconds:F1} ms";
        }
        return string.Join('\n',
            Uno("grados", () => $"{Camino(red, "p0", "p1").Count - 1} pasos"),
            Uno("alcance", () => string.Join(' ', Alcance(red, "p0"))),
            Uno("sugiere", () => Sugiere(red, "p0", 1)[0].Puntos),
            Uno("grupos", () => Grupos(red).Count),
            Uno("puentes", () => Puentes(red).Count),
            Uno("influyentes", () => Influyentes(red, 1)[0].Quien));
    }
    // @fin

    static Red red = new();
    static string O(string sale, string vacio) => sale == "" ? vacio : sale;
    static string EnLineas(List<(string Quien, int Puntos)> xs) => string.Join('\n', xs.Select(x => $"{x.Quien} {x.Puntos}"));
    static string Grados(string a, string b)
    {
        var c = Camino(red, a, b);
        return c.Count == 0 ? "no estan unidos" : $"{c.Count - 1}: {string.Join(' ', c)}";
    }

    static string Haz(string orden, string[] a)
    {
        int nombres = orden switch { "comunes" or "grados" or "fuera" => 2, "de" or "alcance" or "sugiere" => 1, _ => 0 }; // cuántas personas tienen que existir
        if (a.Take(nombres).FirstOrDefault(x => !red.De.ContainsKey(x)) is { } falta) return $"no conozco a {falta}";
        switch (orden)
        {
            case "carga":
                red = new();
                foreach (var linea in File.ReadLines(a[0]))
                {
                    var partes = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries);
                    if (partes.Length > 0) Haz(partes[0], partes[1..]);
                }
                return Haz("datos", []);
            case "amigos": red.Amigos(a[0], a[1]); return "";
            case "fuera": return red.Fuera(a[0], a[1]) ? "si" : "no";
            case "sigue": red.Sigue(a[0], a[1]); return "";
            case "de": return O(string.Join(' ', red.De[a[0]]), "nadie");
            case "datos": return $"{red.De.Count} personas, {red.De.Values.Sum(x => x.Count) / 2} amistades, {red.SigueA.Values.Sum(x => x.Count)} seguimientos";
            case "comunes": return O(string.Join(' ', Comunes(red, a[0], a[1])), "ninguna");
            case "grados": return Grados(a[0], a[1]);
            case "alcance": return string.Join(' ', Alcance(red, a[0]));
            case "sugiere": return O(EnLineas(Sugiere(red, a[0], int.Parse(a[1]))), "nadie");
            case "grupos": return string.Join('\n', Grupos(red).Select(g => $"{g.Count}: {string.Join(' ', g)}"));
            case "puentes": return O(string.Join('\n', Puentes(red)), "ninguno");
            case "influyentes": return EnLineas(Influyentes(red, int.Parse(a[0])));
            case "azar": semilla = long.Parse(a[0]); return PruebaAzar(int.Parse(a[1]));
            case "mide": semilla = long.Parse(a[0]); return Mide(int.Parse(a[1]));
            default: return "no conozco esa orden";
        }
    }

    static void Main()
    {
        Console.InputEncoding = Console.OutputEncoding = Encoding.UTF8;
        CultureInfo.CurrentCulture = CultureInfo.InvariantCulture; // los decimales, siempre con punto
        while (Console.ReadLine() is string linea)
        {
            var partes = linea.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
            if (partes.Length == 0) continue;
            string sale = Haz(partes[0], partes[1..]);
            if (sale != "") Console.WriteLine(sale);
        }
    }
}
