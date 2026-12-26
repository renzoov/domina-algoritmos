// Buscador con autocompletado y corrector: solución.
using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;

static class Programa
{
    // @parte normaliza
    static string[] Palabras(string texto)
    {
        var separado = texto.ToLowerInvariant().Normalize(NormalizationForm.FormD); // á se separa en a y su tilde
        var limpio = string.Concat(separado.Where(c => char.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark)); // y la tilde se va
        return [.. Regex.Matches(limpio, "[a-z0-9]+").Select(m => m.Value)];
    }
    // @fin

    // @parte indice
    class Indice
    {
        public readonly Dictionary<string, Dictionary<int, int>> Donde = []; // palabra -> documento -> veces
        public int Documentos;

        public void Agrega(int numero, string texto)
        {
            Documentos++;
            foreach (var p in Palabras(texto))
            {
                if (!Donde.TryGetValue(p, out var veces)) Donde[p] = veces = [];
                veces[numero] = veces.GetValueOrDefault(numero) + 1;
            }
        }

        public List<int> ConTodas(string consulta)
        {
            var listas = Palabras(consulta).Select(p => Donde.GetValueOrDefault(p) ?? []).OrderBy(x => x.Count).ToList(); // empieza por la palabra más rara
            if (listas.Count == 0) return [];
            return [.. listas[0].Keys.Where(d => listas.All(otra => otra.ContainsKey(d))).Order()];
        }
    }
    // @fin

    // @parte busca
    static IEnumerable<(int Documento, int Puntos)> Busca(Indice indice, string consulta) =>
        indice.ConTodas(consulta).Select(d =>
        {
            double total = 0;
            foreach (var p in Palabras(consulta))
            {
                var donde = indice.Donde[p];
                double veces = donde[d], rareza = Math.Log(1 + (double)indice.Documentos / donde.Count);
                total += veces / (veces + 1) * rareza; // repetir ayuda, pero cada vez menos
            }
            return (d, (int)Math.Floor(total * 1000 + 0.5));
        }).OrderByDescending(x => x.Item2).ThenBy(x => x.d);
    // @fin

    // @parte trie
    class Nodo
    {
        public readonly Dictionary<char, Nodo> Hijos = [];
        public int Veces; // cuántas veces acaba aquí una palabra
    }

    class Trie
    {
        public readonly Nodo Raiz = new();

        public void Agrega(string palabra)
        {
            var n = Raiz;
            foreach (char c in palabra)
            {
                if (!n.Hijos.TryGetValue(c, out var hijo)) n.Hijos[c] = hijo = new Nodo();
                n = hijo;
            }
            n.Veces++;
        }

        public IEnumerable<string> Completa(string prefijo, int cuantas = 5)
        {
            var n = Raiz;
            foreach (char c in prefijo) if (!n.Hijos.TryGetValue(c, out n)) return [];
            var halladas = new List<(int Veces, string Palabra)>();
            void Recorre(Nodo n, string palabra)
            {
                if (n.Veces > 0) halladas.Add((n.Veces, palabra));
                foreach (var (c, hijo) in n.Hijos) Recorre(hijo, palabra + c);
            }
            Recorre(n, prefijo);
            return halladas.OrderByDescending(x => x.Veces).ThenBy(x => x.Palabra, StringComparer.Ordinal).Take(cuantas).Select(x => x.Palabra);
        }
    }
    // @fin

    // @parte distancia
    // La fila de la tabla al añadir la letra c a la otra palabra
    static int[] SiguienteFila(int[] fila, string a, char c)
    {
        var nueva = new int[fila.Length];
        nueva[0] = fila[0] + 1;
        for (int j = 1; j < fila.Length; j++)
        {
            nueva[j] = Math.Min(Math.Min(nueva[j - 1], fila[j]) + 1, fila[j - 1] + (a[j - 1] == c ? 0 : 1));
        }
        return nueva;
    }

    static int[] PrimeraFila(string a) => [.. Enumerable.Range(0, a.Length + 1)];
    static int Distancia(string a, string b) => b.Aggregate(PrimeraFila(a), (fila, c) => SiguienteFila(fila, a, c))[^1];

    static string Corrige(Trie trie, string palabra, int tope = 2)
    {
        int lejos = tope + 1, usada = 0;
        string mejor = "nada";
        void Baja(Nodo n, string escrita, int[] fila)
        {
            int d = fila[^1];
            // más cerca, más usada, antes en el alfabeto
            if (n.Veces > 0 && (d, -n.Veces, string.CompareOrdinal(escrita, mejor)).CompareTo((lejos, -usada, 0)) < 0) (lejos, usada, mejor) = (d, n.Veces, escrita);
            if (fila.Min() > tope) return; // ya se ha pasado: esta rama no sirve
            foreach (var (c, hijo) in n.Hijos) Baja(hijo, escrita + c, SiguienteFila(fila, palabra, c));
        }
        Baja(trie.Raiz, "", PrimeraFila(palabra));
        return mejor;
    }
    // @fin

    // @parte bloom
    class Bloom(int cuantosBits = 1024, int cuantos = 3)
    {
        readonly bool[] bits = new bool[cuantosBits];

        IEnumerable<int> Sitios(string palabra)
        {
            long a = 7, b = 11;
            foreach (char c in palabra)
            {
                a = (a * 31 + c) % 1000003;
                b = (b * 131 + c) % 999983;
            }
            for (int i = 0; i < cuantos; i++) yield return (int)((a + i * b) % bits.Length);
        }

        public void Agrega(string palabra) { foreach (int s in Sitios(palabra)) bits[s] = true; }
        public bool Quiza(string palabra) => Sitios(palabra).All(s => bits[s]);
    }
    // @fin

    // @parte mide
    static string Mide(int n)
    {
        var silabas = "ca sa pe rro ga to lu na ma re mon te rio so la".Split(' ');
        long s = 2026;
        string Silaba() => silabas[(s = s * 48271 % 2147483647) % silabas.Length];
        string Texto() => string.Join(' ', Enumerable.Range(0, 20).Select(_ => Silaba() + Silaba() + Silaba()));
        string[] textos = [.. Enumerable.Range(0, n).Select(_ => Texto())];
        string consulta = "casape rrogato";
        var indice = new Indice();
        var t = Stopwatch.StartNew();
        for (int i = 0; i < n; i++) indice.Agrega(i, textos[i]);
        double prepara = t.Elapsed.TotalMilliseconds;
        List<int> con = [];
        t.Restart();
        for (int vez = 0; vez < 100; vez++) con = indice.ConTodas(consulta);
        double conIndice = t.Elapsed.TotalMicroseconds / 100;
        t.Restart();
        int[] sin = [.. Enumerable.Range(0, n).Where(i => consulta.Split(' ').All(textos[i].Split(' ').Contains))];
        double sinIndice = t.Elapsed.TotalMicroseconds;
        return $"{con.Count} encontrados, {(con.SequenceEqual(sin) ? "igual" : "DISTINTO")} sin indice\n"
            + $"preparar {prepara:F0} ms\nbuscar con indice {conIndice:F0} us, sin indice {sinIndice:F0} us";
    }
    // @fin

    static readonly Indice indice = new();
    static readonly Trie trie = new();
    static readonly Bloom bloom = new();
    static string ONada(string x) => x == "" ? "nada" : x;

    static string Doc(int numero, string texto)
    {
        indice.Agrega(numero, texto);
        foreach (var p in Palabras(texto))
        {
            trie.Agrega(p);
            bloom.Agrega(p);
        }
        return "";
    }

    static string Haz(string orden, string[] a) => orden switch
    {
        "normaliza" => string.Join(' ', Palabras(string.Join(' ', a))),
        "doc" => Doc(int.Parse(a[0]), string.Join(' ', a[1..])),
        "con" => ONada(string.Join(' ', indice.ConTodas(string.Join(' ', a)))),
        "busca" => ONada(string.Join('\n', Busca(indice, string.Join(' ', a)).Select(x => $"{x.Documento} {x.Puntos}"))),
        "completa" => ONada(string.Join(' ', trie.Completa(a[0]))),
        "distancia" => $"{Distancia(a[0], a[1])}",
        "corrige" => Corrige(trie, a[0]),
        "quiza" => bloom.Quiza(a[0]) ? "quiza" : "no",
        "mide" => Mide(int.Parse(a[0])),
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
