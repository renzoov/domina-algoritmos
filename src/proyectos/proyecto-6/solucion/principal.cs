// Comparador de textos como el de Git: solución.
using System.Diagnostics;
using System.Globalization;
using System.Text;
using System.Text.RegularExpressions;

static class Programa
{
    // @parte comun
    // t[i, j]: cuántas líneas comunes hay desde a[i] y b[j] hasta el final
    static int[,] Tabla(string[] a, string[] b)
    {
        var t = new int[a.Length + 1, b.Length + 1];
        for (int i = a.Length - 1; i >= 0; i--)
        {
            for (int j = b.Length - 1; j >= 0; j--) t[i, j] = a[i] == b[j] ? t[i + 1, j + 1] + 1 : Math.Max(t[i + 1, j], t[i, j + 1]);
        }
        return t;
    }

    static List<string> Comun(string[] a, string[] b)
    {
        var t = Tabla(a, b);
        var sale = new List<string>();
        for (int i = 0, j = 0; i < a.Length && j < b.Length;)
        {
            if (a[i] == b[j])
            {
                sale.Add(a[i++]);
                j++;
            }
            else if (t[i + 1, j] >= t[i, j + 1]) i++;
            else j++;
        }
        return sale;
    }
    // @fin

    record struct Renglon(char Que, string Linea); // '=', '-' o '+'

    // @parte myers
    // ¿Se llega a la diagonal k bajando (línea nueva) o yendo a la derecha (línea fuera)?
    static bool Baja(int[] v, int k, int d, int o) => k == -d || (k != d && v[k - 1 + o] < v[k + 1 + o]);

    // El guion más corto y cuántos pasos dio
    static (List<Renglon> Guion, int Pasos) Myers(string[] a, string[] b)
    {
        int n = a.Length, m = b.Length, o = n + m + 1, pasos = 0; // la diagonal k se guarda en la casilla k + o
        var v = new int[2 * o + 1];
        var fotos = new List<int[]>();
        for (int d = 0; ; d++)
        {
            fotos.Add(v[(o - d - 1)..(o + d + 2)]); // hasta dónde se llegaba con d - 1 cambios
            for (int k = -d; k <= d; k += 2)
            {
                int x = Baja(v, k, d, o) ? v[k + 1 + o] : v[k - 1 + o] + 1;
                for (; x < n && x - k < m && a[x] == b[x - k]; x++) pasos++; // las líneas iguales salen gratis
                v[k + o] = x;
                pasos++;
                if (x >= n && x - k >= m) return (Vuelve(a, b, fotos), pasos);
            }
        }
    }

    // Del final al principio, deshaciendo cada paso con las fotos
    static List<Renglon> Vuelve(string[] a, string[] b, List<int[]> fotos)
    {
        var sale = new List<Renglon>();
        int x = a.Length, y = b.Length;
        for (int d = fotos.Count - 1; d >= 0; d--)
        {
            int k = x - y, antes = Baja(fotos[d], k, d, d + 1) ? k + 1 : k - 1;
            int px = fotos[d][antes + d + 1], py = px - antes;
            while (x > px && y > py && x > 0 && y > 0)
            {
                sale.Add(new('=', a[--x]));
                y--;
            }
            if (d == 0) continue;
            sale.Add(x == px ? new('+', b[py]) : new('-', a[px]));
            (x, y) = (px, py);
        }
        sale.Reverse();
        return sale;
    }
    // @fin

    // @parte diff
    record Trozo(int Va, int Na, int Vb, int Nb, List<string> Renglones);

    // Parte el guion en trozos con cambios
    static List<Trozo> Trozos(List<Renglon> guion, int contexto)
    {
        var grupos = new List<(int Primero, int Ultimo)>();
        foreach (var (i, r) in guion.Index())
        {
            if (r.Que == '=') continue;
            if (grupos.Count > 0 && i - grupos[^1].Ultimo <= 2 * contexto + 1) grupos[^1] = (grupos[^1].Primero, i); // dos cambios cercanos comparten trozo
            else grupos.Add((i, i));
        }
        return [.. grupos.Select(g =>
        {
            int desde = Math.Max(0, g.Primero - contexto);
            var antes = guion.Take(desde);
            var dentro = guion.Take(desde..(g.Ultimo + contexto + 1));
            int na = dentro.Count(r => r.Que != '+'), nb = dentro.Count(r => r.Que != '-');
            return new Trozo(antes.Count(r => r.Que != '+') + (na > 0 ? 1 : 0), na, antes.Count(r => r.Que != '-') + (nb > 0 ? 1 : 0), nb,
                [.. dentro.Select(r => (r.Que == '=' ? ' ' : r.Que) + r.Linea)]);
        })];
    }

    static string EscribeDiff(List<Trozo> ts) => ts.Count == 0
        ? "sin cambios"
        : string.Join('\n', ["--- viejo", "+++ nuevo", .. ts.SelectMany(t => t.Renglones.Prepend($"@@ -{t.Va},{t.Na} +{t.Vb},{t.Nb} @@"))]);
    // @fin

    // @parte palabras
    static string Palabras(string vieja, string nueva)
    {
        string[] Parte(string x) => x.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        var grupos = new List<Renglon>();
        foreach (var r in Myers(Parte(vieja), Parte(nueva)).Guion)
        {
            if (grupos.Count > 0 && grupos[^1].Que == r.Que) grupos[^1] = new(r.Que, $"{grupos[^1].Linea} {r.Linea}"); // palabras seguidas del mismo tipo, juntas
            else grupos.Add(r);
        }
        return string.Join(' ', grupos.Select(g => g.Que == '=' ? g.Linea : g.Que == '-' ? $"[-{g.Linea}-]" : $"{{+{g.Linea}+}}"));
    }
    // @fin

    // @parte aplica
    static List<Trozo> LeeParche(string[] lineas)
    {
        var ts = new List<Trozo>();
        foreach (var linea in lineas)
        {
            var m = Regex.Match(linea, @"^@@ -(\d+),(\d+) \+(\d+),(\d+) @@");
            int N(int grupo) => int.Parse(m.Groups[grupo].Value);
            if (m.Success) ts.Add(new(N(1), N(2), N(3), N(4), []));
            else if (ts.Count > 0) ts[^1].Renglones.Add(linea); // las dos primeras líneas son los nombres
        }
        return ts;
    }

    static List<Trozo> AlReves(List<Trozo> ts) =>
        [.. ts.Select(t => new Trozo(t.Vb, t.Nb, t.Va, t.Na, [.. t.Renglones.Select(r => (r[0] == '-' ? '+' : r[0] == '+' ? '-' : ' ') + r[1..])]))];

    // Las líneas nuevas y los avisos. Si un trozo no encaja, sin líneas y con el motivo
    static (string[]? Sale, List<string> Avisos) Aplica(string[] lineas, List<Trozo> ts)
    {
        List<string> sale = [], avisos = [];
        int usadas = 0, movido = 0;
        foreach (var (i, t) in ts.Index())
        {
            string[] busca = [.. t.Renglones.Where(r => r[0] != '+').Select(r => r[1..])];
            int espera = t.Va - (t.Na > 0 ? 1 : 0) + movido, lejos = 0;
            bool Encaja(int p) => p >= usadas && p + t.Na <= lineas.Length && lineas.AsSpan(p, busca.Length).SequenceEqual(busca);
            while (lejos <= lineas.Length && !Encaja(espera - lejos) && !Encaja(espera + lejos)) lejos++;
            if (lejos > lineas.Length) return (null, [$"el trozo {i + 1} no encaja"]);
            int donde = Encaja(espera - lejos) ? espera - lejos : espera + lejos;
            if (lejos > 0) avisos.Add($"trozo {i + 1} movido {donde - espera}");
            movido += donde - espera;
            sale.AddRange(lineas[usadas..donde]);
            sale.AddRange(t.Renglones.Where(r => r[0] != '-').Select(r => r[1..]));
            usadas = donde + t.Na;
        }
        return ([.. sale, .. lineas[usadas..]], avisos);
    }
    // @fin

    static int Cambios(List<Renglon> guion) => guion.Count(r => r.Que != '=');

    // @parte azar
    static string Azar(long s, int n)
    {
        int Dado(int tope) => (int)((s = s * 48271 % 2147483647) % tope);
        string[] Texto()
        {
            var sale = new string[Dado(12)];
            for (int i = 0; i < sale.Length; i++) sale[i] = $"{Dado(3)}";
            return sale;
        }
        bool Da(string[] lineas, List<Trozo> ts, string[] quiero)
        {
            var (sale, avisos) = Aplica(lineas, ts);
            return avisos.Count == 0 && sale!.SequenceEqual(quiero);
        }
        for (int vez = 0; vez < n; vez++)
        {
            string[] a = Texto(), b = Texto();
            var guion = Myers(a, b).Guion;
            var ts = LeeParche(EscribeDiff(Trozos(guion, vez % 4)).Split('\n'));
            string mal = Cambios(guion) != a.Length + b.Length - 2 * Comun(a, b).Count ? "minimo"
                : !Da(a, ts, b) ? "aplica"
                : !Da(b, AlReves(ts), a) ? "deshace" : "";
            if (mal != "") return $"falla {mal}: {string.Join(' ', a)} | {string.Join(' ', b)}";
        }
        return "bien";
    }
    // @fin

    // @parte compara
    static (string[], string[]) Textos(long s, int n, int c)
    {
        int Dado(int tope) => (int)((s = s * 48271 % 2147483647) % tope);
        string[] a = [.. Enumerable.Range(0, n).Select(_ => $"linea {Dado(1000)}")], b = [.. a];
        for (int i = 0; i < c; i++) b[Dado(n)] = $"cambio {i}";
        return (a, b);
    }

    static string Compara(long s, int n, int c, bool tiempos = false)
    {
        var (a, b) = Textos(s, n, c);
        var t = Stopwatch.StartNew();
        Tabla(a, b);
        double t1 = t.Elapsed.TotalMilliseconds;
        t.Restart();
        var (guion, pasos) = Myers(a, b);
        double t2 = t.Elapsed.TotalMilliseconds;
        return $"tabla {(long)n * n} casillas, myers {pasos} pasos, {Cambios(guion)} cambios" + (tiempos ? $"\ntabla {t1:F1} ms, myers {t2:F1} ms" : "");
    }
    // @fin

    static void Escribe(string archivo, IEnumerable<string> lineas) => File.WriteAllText(archivo, string.Concat(lineas.Select(l => l + "\n")));

    static readonly List<string> viejo = [], nuevo = [];
    static (List<Renglon> Guion, int Pasos) Guardados() => Myers([.. viejo], [.. nuevo]);

    static string ConParche(string archivo, string parche, string destino, bool gira)
    {
        var ts = LeeParche(File.ReadAllLines(parche));
        var (sale, avisos) = Aplica(File.ReadAllLines(archivo), gira ? AlReves(ts) : ts);
        if (sale is null) return string.Join('\n', avisos);
        Escribe(destino, sale);
        return string.Join('\n', avisos.Prepend($"trozos aplicados: {ts.Count}"));
    }

    static string Crea(string a, string b, string parche)
    {
        var ts = Trozos(Myers(File.ReadAllLines(a), File.ReadAllLines(b)).Guion, 3);
        Escribe(parche, [EscribeDiff(ts)]);
        return $"trozos: {ts.Count}";
    }

    static string OrdenComun()
    {
        var c = Comun([.. viejo], [.. nuevo]);
        return string.Join('\n', c.Prepend($"{c.Count}"));
    }

    static string Haz(string orden, string[] a)
    {
        string todo = string.Join(' ', a);
        switch (orden)
        {
            case "viejo": viejo.Add(todo); return "";
            case "nuevo": nuevo.Add(todo); return "";
            case "limpia": viejo.Clear(); nuevo.Clear(); return "";
            case "comun": return OrdenComun();
            case "myers": return $"{Cambios(Guardados().Guion)} cambios\n{string.Concat(Guardados().Guion.Select(r => r.Que))}".Trim();
            case "diff": return EscribeDiff(Trozos(Guardados().Guion, int.Parse(a[0])));
            case "palabras": return Palabras(todo.Split('|')[0], todo.Split('|')[1]);
            case "crea": return Crea(a[0], a[1], a[2]);
            case "aplica": return ConParche(a[0], a[1], a[2], false);
            case "deshace": return ConParche(a[0], a[1], a[2], true);
            case "iguales": return File.ReadLines(a[0]).SequenceEqual(File.ReadLines(a[1])) ? "si" : "no";
            case "compara": return Compara(long.Parse(a[0]), int.Parse(a[1]), int.Parse(a[2]));
            case "mide": return Compara(long.Parse(a[0]), int.Parse(a[1]), int.Parse(a[2]), true);
            case "azar": return Azar(long.Parse(a[0]), int.Parse(a[1]));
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
