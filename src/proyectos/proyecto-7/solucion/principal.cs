// Laberintos y sudokus: solución.
using System.Globalization;
using System.Text;

static class Programa
{
    static long semilla;
    static int Azar(int tope) => (int)((semilla = semilla * 48271 % 2147483647) % tope);

    // @parte laberinto
    // Las celdas se numeran por filas. De cada una se guarda a cuáles se puede pasar
    class Laberinto(int filas, int columnas)
    {
        public readonly HashSet<int>[] Pasa = [.. Enumerable.Range(0, filas * columnas).Select(_ => new HashSet<int>())];
        public readonly List<string> Pasos = []; // para la animación

        // Arriba, derecha, abajo, izquierda: las que caen dentro
        public IEnumerable<int> Vecinas(int i)
        {
            int f = i / columnas, c = i % columnas;
            if (f > 0) yield return i - columnas;
            if (c < columnas - 1) yield return i + 1;
            if (f < filas - 1) yield return i + columnas;
            if (c > 0) yield return i - 1;
        }

        public void Abre(int a, int b)
        {
            Pasa[a].Add(b);
            Pasa[b].Add(a);
            Pasos.Add($"abre {a} {b}");
        }

        public string Dibuja(List<int>? camino = null)
        {
            var marcadas = new HashSet<int>(camino ?? []);
            string Fila(int f, Func<int, string> pinta) => string.Concat(Enumerable.Range(f * columnas, columnas).Select(pinta));
            List<string> sale = ["+" + Fila(0, _ => "---+")];
            for (int f = 0; f < filas; f++)
            {
                sale.Add("|" + Fila(f, i => (marcadas.Contains(i) ? " o " : "   ") + (Pasa[i].Contains(i + 1) ? " " : "|")));
                sale.Add("+" + Fila(f, i => Pasa[i].Contains(i + columnas) ? "   +" : "---+"));
            }
            return string.Join('\n', sale);
        }
    }
    // @fin

    // @parte dfs
    // Cava por donde pueda; si se queda sin salida, retrocede
    static Laberinto ConDfs(int filas, int columnas)
    {
        var lab = new Laberinto(filas, columnas);
        HashSet<int> vistas = [0];
        var pila = new Stack<int>([0]);
        while (pila.TryPeek(out int i))
        {
            int[] libres = [.. lab.Vecinas(i).Where(j => !vistas.Contains(j))];
            if (libres.Length == 0)
            {
                pila.Pop();
                continue;
            }
            int j = libres[Azar(libres.Length)];
            lab.Abre(i, j);
            vistas.Add(j);
            pila.Push(j);
        }
        return lab;
    }
    // @fin

    // @parte kruskal
    // Baraja las paredes. Tira cada una si separa dos zonas que aún no se tocan
    static Laberinto ConKruskal(int filas, int columnas)
    {
        var lab = new Laberinto(filas, columnas);
        int[] padre = [.. Enumerable.Range(0, filas * columnas)];
        var paredes = padre.SelectMany(i => lab.Vecinas(i).Where(j => j > i).Select(j => (A: i, B: j))).ToArray();
        for (int i = paredes.Length - 1; i > 0; i--)
        {
            int j = Azar(i + 1);
            (paredes[i], paredes[j]) = (paredes[j], paredes[i]);
        }
        int Jefe(int i)
        {
            while (padre[i] != i) i = padre[i] = padre[padre[i]];
            return i;
        }
        foreach (var (a, b) in paredes)
        {
            if (Jefe(a) == Jefe(b)) continue;
            padre[Jefe(a)] = Jefe(b);
            lab.Abre(a, b);
        }
        return lab;
    }
    // @fin

    // @parte bfs
    // De la primera celda a la última. Devuelve el camino y las celdas miradas, en orden
    static (List<int> Camino, List<int> Miradas) Resuelve(Laberinto lab)
    {
        int meta = lab.Pasa.Length - 1, n = 0;
        var viene = new Dictionary<int, int> { [0] = -1 };
        List<int> cola = [0], camino = [];
        for (; cola[n] != meta; n++) // la cola no se vacía: basta con avanzar por ella
        {
            int i = cola[n];
            foreach (int j in lab.Vecinas(i)) if (lab.Pasa[i].Contains(j) && viene.TryAdd(j, i)) cola.Add(j);
        }
        for (int i = meta; i != -1; i = viene[i]) camino.Add(i);
        camino.Reverse();
        return (camino, cola[..(n + 1)]);
    }
    // @fin

    static int Callejones(Laberinto lab) => lab.Pasa.Count(p => p.Count == 1);

    // @parte compara
    static string Compara(int n)
    {
        string Uno(string nombre, Func<int, int, Laberinto> genera)
        {
            int camino = 0, cierres = 0, mira = 0;
            for (int vez = 0; vez < 20; vez++)
            {
                var lab = genera(n, n);
                var r = Resuelve(lab);
                camino += r.Camino.Count;
                mira += r.Miradas.Count;
                cierres += Callejones(lab);
            }
            return $"{nombre}: camino {camino / 20}, callejones {100 * cierres / (20 * n * n)}%, mira {mira / 20}";
        }
        return Uno("dfs", ConDfs) + "\n" + Uno("kruskal", ConKruskal);
    }
    // @fin

    // @parte sudoku
    static int[] Lee(string texto) => [.. texto.Select(c => char.IsDigit(c) ? c - '0' : 0)];

    // ¿Puede ir x en la casilla i? Mira su fila, su columna y su cuadro
    static bool Cabe(int[] g, int i, int x)
    {
        int f = i / 9, c = i % 9, f0 = f - f % 3, c0 = c - c % 3;
        for (int k = 0; k < 9; k++)
        {
            if (g[f * 9 + k] == x || g[k * 9 + c] == x || g[(f0 + k / 3) * 9 + c0 + k % 3] == x) return false;
        }
        return true;
    }

    class Sudoku(int[] g)
    {
        public int Puestos;
        public readonly List<string> Pasos = [];

        public bool Resuelve(int i = 0)
        {
            while (i < 81 && g[i] > 0) i++;
            if (i == 81) return true;
            for (int x = 1; x <= 9; x++)
            {
                if (!Cabe(g, i, x)) continue;
                g[i] = x;
                Puestos++;
                if (Resuelve(i + 1)) return true;
                g[i] = 0; // vuelta atrás
            }
            return false;
        }
        // @fin

        // @parte rapido
        // La casilla vacía con menos opciones, o nada si el tablero está lleno
        (int I, int[] Caben)? MasClara()
        {
            (int I, int[] Caben)? mejor = null;
            for (int i = 0; i < 81; i++)
            {
                if (g[i] > 0) continue;
                int[] caben = [.. Enumerable.Range(1, 9).Where(x => Cabe(g, i, x))];
                if (mejor is null || caben.Length < mejor.Value.Caben.Length) mejor = (i, caben);
            }
            return mejor;
        }

        public bool Rapido()
        {
            if (MasClara() is not var (i, caben)) return true;
            foreach (int x in caben) // si no hay ninguna, se vuelve atrás ya
            {
                g[i] = x;
                Puestos++;
                Pasos.Add($"pon {i} {x}");
                if (Rapido()) return true;
                g[i] = 0;
                Pasos.Add($"quita {i}");
            }
            return false;
        }
        // @fin

        // @parte soluciones
        // Cuántas soluciones hay, sin pasar de tope
        public int Cuenta(int tope = 2)
        {
            if (MasClara() is not var (i, caben)) return 1;
            int hay = 0;
            foreach (int x in caben)
            {
                if (hay >= tope) break;
                g[i] = x;
                hay += Cuenta(tope - hay);
                g[i] = 0;
            }
            return hay;
        }
        // @fin

        // ¿Hay ya dos números iguales que se ven?
        public bool Choca()
        {
            for (int i = 0; i < 81; i++)
            {
                int x = g[i];
                g[i] = 0; // se aparta un momento para no verse a sí mismo
                bool cabe = x == 0 || Cabe(g, i, x);
                g[i] = x;
                if (!cabe) return true;
            }
            return false;
        }

        public string Dibuja() => string.Join('\n', g.Chunk(9).Select(fila => string.Join(' ', fila.Chunk(3).Select(tres => string.Concat(tres)))));
    }

    static Laberinto actual = new(1, 1);
    static string Genera(string cual, string[] a)
    {
        semilla = long.Parse(a[0]);
        actual = (cual == "dfs" ? (Func<int, int, Laberinto>)ConDfs : ConKruskal)(int.Parse(a[1]), int.Parse(a[2]));
        return actual.Dibuja();
    }
    static string OrdenResuelve()
    {
        var (camino, miradas) = Resuelve(actual);
        return $"camino {camino.Count}, mira {miradas.Count}\n{actual.Dibuja(camino)}";
    }
    static string OrdenCompara(string[] a)
    {
        semilla = long.Parse(a[0]);
        return Compara(int.Parse(a[1]));
    }
    static string ConSudoku(string texto, Func<Sudoku, bool> metodo)
    {
        var s = new Sudoku(Lee(texto));
        return s.Choca() || !metodo(s) ? "sin solucion" : $"{s.Dibuja()}\npuestos {s.Puestos}";
    }
    static string Soluciones(string texto)
    {
        var s = new Sudoku(Lee(texto));
        return s.Choca() ? "ninguna" : new[] { "ninguna", "una", "varias" }[s.Cuenta()];
    }
    static string Graba(string cual, string[] a)
    {
        Genera(cual, a);
        var (camino, miradas) = Resuelve(actual);
        return string.Join('\n', [$"laberinto {a[1]} {a[2]}", .. actual.Pasos, .. miradas.Select(i => $"mira {i}"), $"camino {string.Join(' ', camino)}"]);
    }
    static string GrabaSudoku(string texto)
    {
        var s = new Sudoku(Lee(texto));
        s.Rapido();
        return string.Join('\n', s.Pasos.Prepend($"sudoku {texto}"));
    }

    static string Haz(string orden, string[] a) => orden switch
    {
        "dfs" or "kruskal" => Genera(orden, a),
        "datos" => $"pasillos {actual.Pasa.Sum(p => p.Count) / 2}, callejones {Callejones(actual)}",
        "resuelve" => OrdenResuelve(),
        "compara" => OrdenCompara(a),
        "sudoku" => ConSudoku(a[0], s => s.Resuelve()),
        "rapido" => ConSudoku(a[0], s => s.Rapido()),
        "soluciones" => Soluciones(a[0]),
        "graba" => Graba(a[0], a[1..]),
        "graba-sudoku" => GrabaSudoku(a[0]),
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
