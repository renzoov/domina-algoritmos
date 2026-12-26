// Rutas en el mapa de tu ciudad: solución.
using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;

static class Programa
{
    record struct Punto(double Lat, double Lon);

    // @parte metros
    // Metros en línea recta sobre la esfera entre dos puntos
    static double Metros(Punto a, Punto b)
    {
        double R(double grados) => grados * Math.PI / 180;
        double h = Math.Pow(Math.Sin(R(b.Lat - a.Lat) / 2), 2)
            + Math.Cos(R(a.Lat)) * Math.Cos(R(b.Lat)) * Math.Pow(Math.Sin(R(b.Lon - a.Lon) / 2), 2);
        return 2 * 6371000 * Math.Asin(Math.Sqrt(h));
    }
    // @fin

    // @parte carga
    record Calle(string Nombre, List<long> Ids, bool UnSentido);

    static readonly HashSet<string> PARA_COCHES = ["motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street", "service"];

    static (Dictionary<long, Punto>, List<Calle>) LeeOsm(string archivo)
    {
        var puntos = new Dictionary<long, Punto>();
        var calles = new List<Calle>();
        List<long> ids = [];
        Dictionary<string, string> marcas = [];
        foreach (var linea in File.ReadLines(archivo).Select(x => x.Trim()))
        {
            string Dato(string nombre) => Regex.Match(linea, $"\\b{nombre}=\"([^\"]*)\"").Groups[1].Value;
            if (linea.StartsWith("<node ")) puntos[long.Parse(Dato("id"))] = new(double.Parse(Dato("lat")), double.Parse(Dato("lon")));
            else if (linea.StartsWith("<way ")) (ids, marcas) = ([], []); // empieza otra: se olvida la anterior
            else if (linea.StartsWith("<nd ")) ids.Add(long.Parse(Dato("ref")));
            else if (linea.StartsWith("<tag ")) marcas[Dato("k")] = Dato("v");
            else if (linea.StartsWith("</way>") && PARA_COCHES.Contains(Regex.Replace(marcas.GetValueOrDefault("highway", ""), "_link$", "")))
            {
                calles.Add(new(marcas.GetValueOrDefault("name", "sin nombre"), ids, marcas.GetValueOrDefault("oneway") == "yes"));
            }
        }
        return (puntos, calles);
    }
    // @fin

    // @parte grafo
    record Tramo(long A, int M, string Calle);

    class Mapa
    {
        public readonly Dictionary<long, List<Tramo>> Tramos = []; // cruce -> a dónde se llega
        public readonly Dictionary<long, Punto> Puntos;
        public readonly List<Calle> Calles;

        public Mapa(Dictionary<long, Punto> puntos, List<Calle> calles)
        {
            Calles = calles;
            foreach (var (nombre, ids, unSentido) in calles)
            {
                for (int k = 1; k < ids.Count; k++)
                {
                    long a = ids[k - 1], b = ids[k];
                    int m = (int)Math.Ceiling(Metros(puntos[a], puntos[b]));
                    Salen(a).Add(new(b, m, nombre));
                    var vuelta = Salen(b); // aunque no salga nadie, el cruce existe
                    if (!unSentido) vuelta.Add(new(a, m, nombre));
                }
            }
            Puntos = Tramos.Keys.ToDictionary(i => i, i => puntos[i]); // los que no son de una calle, fuera
        }

        List<Tramo> Salen(long i)
        {
            if (!Tramos.TryGetValue(i, out var suyos)) Tramos[i] = suyos = [];
            return suyos;
        }

        public (double Metros, long Cruce) Cerca(Punto p) => Puntos.Select(x => (Metros(p, x.Value), x.Key)).Min();
    }
    // @fin

    // @parte dijkstra
    record Ruta(int Metros, int Mira, List<long> Camino, List<string> Calles);

    // El camino más corto de a hasta b. Con falta = 0 es Dijkstra; con los metros en línea recta, A*
    static Ruta? Busca(Mapa mapa, long a, long b, Func<long, int>? falta = null)
    {
        falta ??= _ => 0;
        var llevo = new Dictionary<long, int> { [a] = 0 };
        var viene = new Dictionary<long, (long Antes, string Calle)>();
        var listos = new HashSet<long>();
        var cola = new PriorityQueue<long, (int, long)>(); // sale el cruce con la prioridad menor
        cola.Enqueue(a, (falta(a), a));
        while (cola.TryDequeue(out long i, out _))
        {
            if (!listos.Add(i)) continue; // una copia vieja, con más metros
            if (i == b) break;
            foreach (var t in mapa.Tramos[i])
            {
                int total = llevo[i] + t.M;
                if (total >= llevo.GetValueOrDefault(t.A, int.MaxValue)) continue;
                llevo[t.A] = total;
                viene[t.A] = (i, t.Calle);
                cola.Enqueue(t.A, (total + falta(t.A), t.A));
            }
        }
        if (!listos.Contains(b)) return null;
        List<long> camino = [b];
        List<string> calles = [];
        for (long i = b; i != a;) // de vuelta, siguiendo de dónde se vino
        {
            (i, string calle) = viene[i];
            camino.Add(i);
            if (calles.Count == 0 || calles[^1] != calle) calles.Add(calle);
        }
        camino.Reverse();
        calles.Reverse();
        return new(llevo[b], listos.Count, camino, calles);
    }
    // @fin

    // @parte a
    static Ruta? Rapida(Mapa mapa, long a, long b) => Busca(mapa, a, b, i => (int)Metros(mapa.Puntos[i], mapa.Puntos[b]));
    // @fin

    // @parte compara
    // n por n cruces. Faltan una de cada diez calles y cada cruce está un poco movido
    static (Mapa, List<(long A, long B)>) Ciudad(long s, int n)
    {
        int Azar(int tope) => (int)((s = s * 48271 % 2147483647) % tope);
        var puntos = new Dictionary<long, Punto>();
        List<Calle> calles = [];
        List<(long, long)> pares = [];
        for (int i = 0; i < n * n; i++) puntos[i] = new(i / n * 0.001 + Azar(400) / 1e6, i % n * 0.001 + Azar(400) / 1e6);
        for (int i = 0; i < n * n; i++)
        {
            if (i % n < n - 1 && Azar(10) > 0) calles.Add(new("fila", [i, i + 1], false));
            if (i < n * n - n && Azar(10) > 0) calles.Add(new("columna", [i, i + n], false));
        }
        for (int k = 0; k < 50; k++) pares.Add((Azar(n * n), Azar(n * n)));
        return (new(puntos, calles), pares);
    }

    static (string, double, double) Compara(long s, int n)
    {
        var (mapa, pares) = Ciudad(s, n);
        var buenos = pares.Where(p => mapa.Tramos.ContainsKey(p.A) && mapa.Tramos.ContainsKey(p.B)).ToList();
        (List<Ruta?>, double) Mide(Func<Mapa, long, long, Ruta?> metodo)
        {
            var t = Stopwatch.StartNew();
            var rutas = buenos.Select(p => metodo(mapa, p.A, p.B)).ToList();
            return (rutas, t.Elapsed.TotalMilliseconds / buenos.Count);
        }
        var (d, tiempoD) = Mide((m, a, b) => Busca(m, a, b));
        var (r, tiempoR) = Mide(Rapida);
        bool iguales = d.Select(x => x?.Metros).SequenceEqual(r.Select(x => x?.Metros));
        int Media(List<Ruta?> xs) => (int)xs.OfType<Ruta>().Average(x => x.Mira);
        return ($"dijkstra mira {Media(d)}, a* mira {Media(r)}, {(iguales ? "mismos metros" : "DISTINTO")}", tiempoD, tiempoR);
    }
    // @fin

    // @parte svg
    static string Svg(Mapa mapa, long a, long b)
    {
        var todos = mapa.Puntos.Values;
        double oeste = todos.Min(p => p.Lon), norte = todos.Max(p => p.Lat);
        double encoge = Math.Cos(todos.Average(p => p.Lat) * Math.PI / 180); // un grado de longitud mide menos lejos del ecuador
        double escala = 560 / Math.Max((todos.Max(p => p.Lon) - oeste) * encoge, norte - todos.Min(p => p.Lat));
        string Linea(List<long> ids, string color, int ancho)
        {
            var xy = ids.Select(i => mapa.Puntos[i]).Select(p => $"{20 + (p.Lon - oeste) * encoge * escala:F0},{20 + (norte - p.Lat) * escala:F0}");
            return $"""<polyline points="{string.Join(' ', xy)}" fill="none" stroke="{color}" stroke-width="{ancho}"/>""";
        }
        List<string> sale = ["""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" style="background:#0b090f">"""];
        sale.AddRange(mapa.Calles.Select(c => Linea(c.Ids, "#8a83a0", 3)));
        if (Busca(mapa, a, b) is { } ruta) sale.Add(Linea(ruta.Camino, "#b6ff00", 7));
        return string.Join('\n', [.. sale, "</svg>"]);
    }
    // @fin

    static Mapa mapa = new([], []);
    static string Cuenta(Ruta? r) => r is null ? "no hay ruta" : $"{r.Metros} m, mira {r.Mira}\n{string.Join(' ', r.Camino)}\n{string.Join(", ", r.Calles)}";

    static string Carga(string archivo)
    {
        var (puntos, calles) = LeeOsm(archivo);
        mapa = new(puntos, calles);
        return $"{calles.Count} calles";
    }
    static string Vecinos(long a)
    {
        var sale = string.Join('\n', mapa.Tramos[a].OrderBy(t => t.A).Select(t => $"{t.A} {t.M} m {t.Calle}"));
        return sale == "" ? "ninguno" : sale;
    }
    static string Cerca(double lat, double lon)
    {
        var (m, i) = mapa.Cerca(new(lat, lon));
        return $"{i} a {Math.Ceiling(m)} m";
    }
    static string MideRutas(long s, int n)
    {
        var (sale, d, r) = Compara(s, n);
        return $"{sale}\ndijkstra {d:F2} ms, a* {r:F2} ms por ruta";
    }

    static string Haz(string orden, string[] a) => orden switch
    {
        "carga" => Carga(a[0]),
        "metros" => $"{Math.Ceiling(Metros(mapa.Puntos[long.Parse(a[0])], mapa.Puntos[long.Parse(a[1])]))}",
        "vecinos" => Vecinos(long.Parse(a[0])),
        "estado" => $"{mapa.Tramos.Count} cruces, {mapa.Tramos.Values.Sum(t => t.Count)} tramos",
        "cerca" => Cerca(double.Parse(a[0]), double.Parse(a[1])),
        "ruta" => Cuenta(Busca(mapa, long.Parse(a[0]), long.Parse(a[1]))),
        "rapida" => Cuenta(Rapida(mapa, long.Parse(a[0]), long.Parse(a[1]))),
        "compara" => Compara(long.Parse(a[0]), int.Parse(a[1])).Item1,
        "mide" => MideRutas(long.Parse(a[0]), int.Parse(a[1])),
        "svg" => Svg(mapa, long.Parse(a[0]), long.Parse(a[1])),
        _ => "no conozco esa orden",
    };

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
