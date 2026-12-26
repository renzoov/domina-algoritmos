// Visualizador de ordenamientos: solución.
using System.Globalization;
using System.Text;

static class Programa
{
    // @parte dibuja
    static string Dibuja(int[] xs)
    {
        int ancho = xs.Max(x => x.ToString().Length);
        string Fila(Func<int, string> pinta) => string.Join(' ', xs.Select(x => pinta(x).PadLeft(ancho))).TrimEnd();
        var filas = new List<string>();
        for (int alto = xs.Max(); alto > 0; alto--) filas.Add(Fila(x => x >= alto ? "#" : " ")); // de arriba abajo
        filas.Add(Fila(x => x.ToString()));
        return string.Join('\n', filas);
    }
    // @fin

    // @parte registro
    // Un arreglo que apunta todo lo que le hacen
    class Registro(int[] datos)
    {
        public readonly int[] Xs = [.. datos];
        public readonly List<string> Pasos = [];
        int comparaciones, cambios;

        public bool Menor(int i, int j)
        {
            comparaciones++;
            Pasos.Add($"compara {i} {j}");
            return Xs[i] < Xs[j];
        }

        public void Cambia(int i, int j)
        {
            cambios++;
            Pasos.Add($"cambia {i} {j}");
            (Xs[i], Xs[j]) = (Xs[j], Xs[i]);
        }

        public void Pon(int i, int x)
        {
            cambios++;
            Pasos.Add($"pon {i} {x}");
            Xs[i] = x;
        }

        public string Totales() => $"comparaciones {comparaciones} cambios {cambios}";
    }
    // @fin

    // @parte sencillos
    static void Burbuja(Registro r)
    {
        for (int fin = r.Xs.Length - 1; fin > 0; fin--)
        {
            bool hubo = false;
            for (int i = 0; i < fin; i++)
            {
                if (!r.Menor(i + 1, i)) continue;
                r.Cambia(i, i + 1);
                hubo = true;
            }
            if (!hubo) return; // una pasada sin cambios: ya está
        }
    }

    static void Seleccion(Registro r)
    {
        for (int i = 0; i < r.Xs.Length - 1; i++)
        {
            int m = i;
            for (int j = i + 1; j < r.Xs.Length; j++) if (r.Menor(j, m)) m = j;
            if (m != i) r.Cambia(i, m);
        }
    }

    static void Insercion(Registro r, int salto = 1)
    {
        for (int i = salto; i < r.Xs.Length; i++)
        {
            for (int j = i; j >= salto && r.Menor(j, j - salto); j -= salto) r.Cambia(j - salto, j);
        }
    }

    static void Shell(Registro r)
    {
        for (int salto = r.Xs.Length / 2; salto > 0; salto /= 2) Insercion(r, salto);
    }
    // @fin

    // @parte rapidos
    static void Mezcla(Registro r, int a, int b)
    {
        if (b - a < 2) return;
        int m = (a + b) / 2;
        Mezcla(r, a, m);
        Mezcla(r, m, b);
        var sale = new List<int>();
        int i = a, j = m;
        while (i < m && j < b) sale.Add(r.Menor(j, i) ? r.Xs[j++] : r.Xs[i++]); // si empatan, el de la izquierda: estable
        sale.AddRange([.. r.Xs[i..m], .. r.Xs[j..b]]);
        for (int k = 0; k < sale.Count; k++) r.Pon(a + k, sale[k]);
    }

    static void Rapido(Registro r, int a, int b)
    {
        if (a >= b) return;
        r.Cambia((a + b) / 2, b); // el pivote, al final
        int frontera = a;
        for (int i = a; i < b; i++)
        {
            if (!r.Menor(i, b)) continue;
            if (i != frontera) r.Cambia(i, frontera);
            frontera++;
        }
        r.Cambia(frontera, b);
        Rapido(r, a, frontera - 1);
        Rapido(r, frontera + 1, b);
    }

    static void Baja(Registro r, int i, int n)
    {
        while (2 * i + 1 < n)
        {
            int h = 2 * i + 1;
            if (h + 1 < n && r.Menor(h, h + 1)) h++; // el hijo mayor
            if (!r.Menor(i, h)) return;
            r.Cambia(i, h);
            i = h;
        }
    }

    static void Monticulo(Registro r)
    {
        int n = r.Xs.Length;
        for (int i = n / 2 - 1; i >= 0; i--) Baja(r, i, n);
        for (int fin = n - 1; fin > 0; fin--)
        {
            r.Cambia(0, fin);
            Baja(r, 0, fin);
        }
    }
    // @fin

    static readonly (string Nombre, Action<Registro> Ordena)[] SIETE =
    [
        ("burbuja", Burbuja), ("seleccion", Seleccion), ("insercion", r => Insercion(r)), ("shell", Shell),
        ("mezcla", r => Mezcla(r, 0, r.Xs.Length)), ("rapido", r => Rapido(r, 0, r.Xs.Length - 1)), ("monticulo", Monticulo),
    ];

    // @parte ordena
    static Registro Ordena(string nombre, int[] xs)
    {
        var r = new Registro(xs);
        SIETE.First(x => x.Nombre == nombre).Ordena(r);
        return r;
    }

    static string OrdenOrdena(string nombre, int[] xs)
    {
        var r = Ordena(nombre, xs);
        return string.Join('\n', [$"datos {string.Join(' ', xs)}", .. r.Pasos, $"final {string.Join(' ', r.Xs)}", r.Totales()]);
    }
    // @fin

    // @parte datos
    static int[] Datos(string tipo, long s, int n)
    {
        int Azar(int tope) => (int)((s = s * 48271 % 2147483647) % tope);
        int[] xs = [.. Enumerable.Range(1, n)];
        if (tipo == "reves") return [.. xs.Reverse()];
        if (tipo != "casi") return [.. xs.Select(_ => Azar(tipo == "azar" ? n : 3) + 1)];
        for (int vez = 0; vez <= n / 20; vez++) // casi ordenados: unos pocos vecinos cambiados
        {
            int i = Azar(n - 1);
            (xs[i], xs[i + 1]) = (xs[i + 1], xs[i]);
        }
        return xs;
    }

    static string Compara(string tipo, long s, int n)
    {
        var xs = Datos(tipo, s, n);
        return string.Join('\n', SIETE.Select(x => $"{x.Nombre} {Ordena(x.Nombre, xs).Totales()}"));
    }
    // @fin

    static int[] Numeros(string[] xs) => [.. xs.Select(int.Parse)];

    static string Haz(string orden, string[] a) => orden switch
    {
        "dibuja" => Dibuja(Numeros(a)),
        "ordena" => OrdenOrdena(a[0], Numeros(a[1..])),
        "cuenta" => Ordena(a[0], Numeros(a[1..])).Totales(),
        "datos" => string.Join(' ', Datos(a[0], long.Parse(a[1]), int.Parse(a[2]))),
        "compara" => Compara(a[0], long.Parse(a[1]), int.Parse(a[2])),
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
