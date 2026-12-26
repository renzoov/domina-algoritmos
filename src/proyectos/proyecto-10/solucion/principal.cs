// Planificador de tareas: solución.
using System.Globalization;
using System.Text;

static class Programa
{
    static readonly StringComparer Alfabetico = StringComparer.Ordinal;

    // @parte tareas
    class Plan
    {
        public readonly Dictionary<string, int> Horas = [];
        public readonly Dictionary<string, string[]> Antes = []; // tarea -> las que van antes

        public void Tarea(string nombre, int horas, IEnumerable<string> antes)
        {
            Horas[nombre] = horas;
            Antes[nombre] = [.. antes.Distinct()]; // sin repetir
        }

        public string[] Falta() => [.. Antes.Values.SelectMany(x => x).Distinct().Where(a => !Horas.ContainsKey(a)).Order(Alfabetico)];

        // Lo mismo al revés: a quién desbloquea cada una
        public Dictionary<string, List<string>> Despues()
        {
            var sale = Horas.Keys.ToDictionary(t => t, _ => new List<string>());
            foreach (var (t, xs) in Antes) foreach (var a in xs) sale[a].Add(t);
            return sale;
        }
    }
    // @fin

    // @parte orden
    // Kahn, con un montículo para que los empates salgan por orden alfabético
    static List<string> Orden(Plan plan)
    {
        var faltan = plan.Antes.ToDictionary(x => x.Key, x => x.Value.Length);
        var despues = plan.Despues();
        var sale = new List<string>();
        var listas = new PriorityQueue<string, string>(faltan.Where(x => x.Value == 0).Select(x => (x.Key, x.Key)), Alfabetico);
        while (listas.TryDequeue(out var t, out _))
        {
            sale.Add(t);
            foreach (var s in despues[t]) if (--faltan[s] == 0) listas.Enqueue(s, s);
        }
        return sale; // si faltan tareas, hay un círculo
    }

    static IEnumerable<IEnumerable<string>> Tandas(Plan plan)
    {
        var numero = new Dictionary<string, int>();
        foreach (var t in Orden(plan)) numero[t] = plan.Antes[t].Select(a => numero[a] + 1).DefaultIfEmpty(0).Max();
        return numero.Keys.Order(Alfabetico).GroupBy(t => numero[t]).OrderBy(g => g.Key);
    }
    // @fin

    // @parte circulo
    // Un círculo, empezando por su primera tarea en orden alfabético, o nada
    static List<string> Circulo(Plan plan)
    {
        var atascadas = new SortedSet<string>(plan.Horas.Keys.Except(Orden(plan)), Alfabetico);
        if (atascadas.Count == 0) return [];
        var camino = new List<string>();
        string t = atascadas.Min!;
        while (!camino.Contains(t)) // una atascada siempre espera a otra atascada
        {
            camino.Add(t);
            t = plan.Antes[t].Where(atascadas.Contains).Min(Alfabetico)!;
        }
        var giro = camino[camino.IndexOf(t)..];
        int k = giro.IndexOf(giro.Min(Alfabetico)!);
        return [.. giro[k..], .. giro[..k]];
    }
    // @fin

    // @parte critica
    // Lo antes que puede empezar cada una, lo más tarde que debe, y el total
    static (Dictionary<string, int> Pronto, Dictionary<string, int> Tarde, int Total) Tiempos(Plan plan)
    {
        var pasos = Orden(plan);
        var despues = plan.Despues();
        Dictionary<string, int> pronto = [], tarde = [];
        int total = 0;
        foreach (var t in pasos)
        {
            pronto[t] = plan.Antes[t].Select(a => pronto[a] + plan.Horas[a]).DefaultIfEmpty(0).Max();
            total = Math.Max(total, pronto[t] + plan.Horas[t]);
        }
        foreach (var t in Enumerable.Reverse(pasos)) tarde[t] = despues[t].Select(s => tarde[s]).DefaultIfEmpty(total).Min() - plan.Horas[t];
        return (pronto, tarde, total);
    }

    // Una cadena de tareas sin holgura, del principio al final
    static (List<string> Cadena, int Total) Critica(Plan plan)
    {
        var (pronto, tarde, total) = Tiempos(plan);
        var cadena = new List<string>();
        int hora = 0;
        foreach (var t in Orden(plan))
        {
            if (pronto[t] != tarde[t] || pronto[t] != hora) continue;
            if (cadena.Count > 0 && !plan.Antes[t].Contains(cadena[^1])) continue;
            cadena.Add(t);
            hora += plan.Horas[t];
        }
        return (cadena, total);
    }
    // @fin

    // @parte reparte
    record Turno(int Hora, int Quien, string Tarea);

    // Cuando alguien queda libre, coge la tarea lista más urgente
    static (List<Turno> Turnos, int Fin) Reparte(Plan plan, int personas)
    {
        var tarde = Tiempos(plan).Tarde;
        var despues = plan.Despues();
        var faltan = plan.Antes.ToDictionary(x => x.Key, x => x.Value.Length);
        // urgente = la que antes tiene que empezar; si empatan, por orden alfabético
        var urgencia = Comparer<string>.Create((a, b) => tarde[a] != tarde[b] ? tarde[a].CompareTo(tarde[b]) : string.CompareOrdinal(a, b));
        var listas = new PriorityQueue<string, string>(faltan.Where(x => x.Value == 0).Select(x => (x.Key, x.Key)), urgencia);
        var libres = new PriorityQueue<int, int>(Enumerable.Range(1, personas).Select(p => (p, p)));
        var haciendo = new PriorityQueue<Turno, int>(); // por la hora en que acaban
        var turnos = new List<Turno>();
        int hora = 0;
        while (listas.Count > 0 || haciendo.Count > 0)
        {
            while (listas.Count > 0 && libres.Count > 0)
            {
                var turno = new Turno(hora, libres.Dequeue(), listas.Dequeue());
                turnos.Add(turno);
                haciendo.Enqueue(turno, hora + plan.Horas[turno.Tarea]);
            }
            haciendo.TryPeek(out _, out hora); // salta a la próxima que acaba
            while (haciendo.TryPeek(out var acaba, out int cuando) && cuando == hora)
            {
                haciendo.Dequeue();
                libres.Enqueue(acaba.Quien, acaba.Quien);
                foreach (var s in despues[acaba.Tarea]) if (--faltan[s] == 0) listas.Enqueue(s, s);
            }
        }
        return (turnos, hora);
    }
    // @fin

    // @parte huecos
    // Une los que se pisan o se tocan
    static List<(int Desde, int Hasta)> Junta(IEnumerable<(int Desde, int Hasta)> ratos)
    {
        var sale = new List<(int Desde, int Hasta)>();
        foreach (var (a, b) in ratos.OrderBy(r => r.Desde))
        {
            if (sale.Count > 0 && a <= sale[^1].Hasta) sale[^1] = (sale[^1].Desde, Math.Max(sale[^1].Hasta, b));
            else sale.Add((a, b));
        }
        return sale;
    }

    static List<(int Desde, int Hasta)> Huecos(List<(int, int)> ocupado, int desde, int hasta)
    {
        var sale = new List<(int, int)>();
        foreach (var (a, b) in Junta(ocupado))
        {
            if (a > desde && desde < hasta) sale.Add((desde, Math.Min(a, hasta)));
            desde = Math.Max(desde, b);
        }
        if (desde < hasta) sale.Add((desde, hasta));
        return sale;
    }
    // @fin

    // @parte calendario
    // De horas de trabajo a horas del calendario: se saltan los ratos ocupados
    static int AlReloj(List<(int, int)> ocupado, int hora, bool acaba = false)
    {
        foreach (var (a, b) in Junta(ocupado))
        {
            if (hora < a || (acaba && hora == a)) break; // lo que acaba justo al empezar un rato ocupado, acaba ahí
            hora += b - a;
        }
        return hora;
    }
    // @fin

    static long semilla;
    static int Dado(int tope) => (int)((semilla = semilla * 48271 % 2147483647) % tope);

    // @parte azar
    static string PruebaAzar(int n)
    {
        for (int vez = 0; vez < n; vez++)
        {
            var plan = new Plan();
            int cuantas = 1 + Dado(6);
            for (int i = 0; i < cuantas; i++) // casi siempre se mira atrás; a veces, a cualquiera
            {
                int tope = Dado(8) == 0 ? cuantas : i, horas = 1 + Dado(9);
                var antes = new List<string>();
                for (int k = Dado(3); k > 0; k--) if (tope > 0) antes.Add($"t{Dado(tope)}");
                plan.Tarea($"t{i}", horas, antes);
            }
            string mal = Revisa(plan);
            if (mal != "") return $"falla {mal}: {string.Join(", ", plan.Horas.Select(x => $"{x.Key} {x.Value} [{string.Join(' ', plan.Antes[x.Key])}]"))}";
        }
        return "bien";
    }

    // ¿Va cada tarea detrás de las que necesita?
    static bool Vale(Plan plan, List<string> pasos) => pasos.Index().All(x => plan.Antes[x.Item].All(pasos[..x.Index].Contains));

    static IEnumerable<List<string>> Ordenaciones(List<string> xs) =>
        xs.Count == 0 ? [[]] : xs.SelectMany(x => Ordenaciones([.. xs.Where(y => y != x)]).Select(resto => (List<string>)[x, .. resto]));

    static string Revisa(Plan plan)
    {
        List<string> pasos = Orden(plan), giro = Circulo(plan);
        bool sePuede = Ordenaciones([.. plan.Horas.Keys]).Any(p => Vale(plan, p)); // probando todos los órdenes
        if (sePuede != (pasos.Count == plan.Horas.Count) || !Vale(plan, pasos)) return "orden";
        if (sePuede != (giro.Count == 0)) return "circulo";
        if (giro.Index().Any(x => !plan.Antes[x.Item].Contains(giro[(x.Index + 1) % giro.Count]))) return "circulo";
        if (!sePuede) return "";
        int trabajo = plan.Horas.Values.Sum();
        var (cadena, total) = Critica(plan);
        if (cadena.Sum(t => plan.Horas[t]) != total || total != Reparte(plan, plan.Horas.Count).Fin) return "critica";
        var (turnos, fin) = Reparte(plan, 2);
        var empieza = turnos.ToDictionary(t => t.Tarea, t => t.Hora);
        int Acaba(string t) => empieza[t] + plan.Horas[t];
        if (turnos.Any(t => pasos.Count(p => empieza[p] <= t.Hora && t.Hora < Acaba(p)) > 2)) return "reparte";
        if (turnos.Any(t => plan.Antes[t.Tarea].Any(a => Acaba(a) > t.Hora))) return "reparte";
        if (Reparte(plan, 1).Fin != trabajo || fin < total || 2 * fin < trabajo || fin > trabajo) return "reparte";
        var ocupado = new List<(int Desde, int Hasta)>();
        for (int k = Dado(5); k > 0; k--)
        {
            int a = Dado(20);
            ocupado.Add((a, a + 1 + Dado(5)));
        }
        int[] libres = [.. Enumerable.Range(0, 24).Where(h => !ocupado.Any(r => r.Desde <= h && h < r.Hasta))];
        if (!Huecos(ocupado, 0, 24).SelectMany(r => Enumerable.Range(r.Desde, r.Hasta - r.Desde)).SequenceEqual(libres)) return "huecos";
        return libres.Index().Any(x => AlReloj(ocupado, x.Index) != x.Item) ? "calendario" : "";
    }
    // @fin

    static Plan plan = new();
    static List<(int, int)> ocupado = [];
    static string Une(IEnumerable<string> xs) => string.Join(' ', xs);

    // Antes de calcular nada, comprueba que el plan se pueda hacer
    static string ConPlan(Func<string> hace)
    {
        if (plan.Falta() is { Length: > 0 } falta) return $"falta definir: {Une(falta)}";
        var giro = Circulo(plan);
        return giro.Count > 0 ? $"circulo: {string.Join(" <- ", giro.Append(giro[0]))}" : hace();
    }
    static string EnTurnos(int personas, Func<int, bool, int> reloj)
    {
        var (turnos, fin) = Reparte(plan, personas);
        var sale = turnos.Select(t => $"{reloj(t.Hora, false)}-{reloj(t.Hora + plan.Horas[t.Tarea], true)} persona {t.Quien}: {t.Tarea}");
        return string.Join('\n', sale.Append($"acaba en {reloj(fin, true)}"));
    }
    static string Holgura()
    {
        var (pronto, tarde, _) = Tiempos(plan);
        return string.Join('\n', Orden(plan).Select(t => $"{t} {pronto[t]} {tarde[t]} sobra {tarde[t] - pronto[t]}"));
    }
    static string Carga(string archivo)
    {
        (plan, ocupado) = (new(), []);
        foreach (var linea in File.ReadLines(archivo))
        {
            var partes = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            if (partes.Length > 0) Haz(partes[0], partes[1..]);
        }
        return $"{plan.Horas.Count} tareas, {plan.Horas.Values.Sum()} horas";
    }
    static string OrdenHuecos(int desde, int hasta)
    {
        var sale = Huecos(ocupado, desde, hasta);
        return sale.Count == 0 ? "ninguno" : string.Join('\n', sale.Select(r => $"{r.Desde}-{r.Hasta}"));
    }

    static string Haz(string orden, string[] a)
    {
        switch (orden)
        {
            case "carga": return Carga(a[0]);
            case "tarea": plan.Tarea(a[0], int.Parse(a[1]), a[2..]); return "";
            case "falta": return plan.Falta() is { Length: > 0 } falta ? Une(falta) : "nada";
            case "orden": return ConPlan(() => Une(Orden(plan)));
            case "tandas": return ConPlan(() => string.Join('\n', Tandas(plan).Select(Une)));
            case "circulo": return ConPlan(() => "ninguno");
            case "critica": return ConPlan(() => $"{Critica(plan).Total} horas: {Une(Critica(plan).Cadena)}");
            case "holgura": return ConPlan(Holgura);
            case "reparte": return ConPlan(() => EnTurnos(int.Parse(a[0]), (hora, _) => hora));
            case "ocupado": ocupado.Add((int.Parse(a[0]), int.Parse(a[1]))); return "";
            case "huecos": return OrdenHuecos(int.Parse(a[0]), int.Parse(a[1]));
            case "calendario": return ConPlan(() => EnTurnos(int.Parse(a[0]), (hora, acaba) => AlReloj(ocupado, hora, acaba)));
            case "azar": semilla = long.Parse(a[0]); return PruebaAzar(int.Parse(a[1]));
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
