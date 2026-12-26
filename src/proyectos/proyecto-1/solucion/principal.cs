// Tu propia librería de estructuras: solución.
using System.Diagnostics;
using System.Globalization;
using System.Text;

static class Programa
{
    // @parte arreglo
    class Arreglo<T>
    {
        T?[] casillas = new T?[4]; // la memoria reservada
        public int N;              // las que se usan
        public int Capacidad => casillas.Length;

        public void Agrega(T x)
        {
            if (N == casillas.Length)
            {
                var nuevas = new T?[2 * N];
                for (int i = 0; i < N; i++) nuevas[i] = casillas[i];
                casillas = nuevas;
            }
            casillas[N++] = x;
        }

        public T Lee(int i)
        {
            if (i < 0 || i >= N) throw new ArgumentOutOfRangeException(nameof(i));
            return casillas[i]!;
        }

        public T Quita()
        {
            var x = Lee(N - 1);
            casillas[--N] = default; // que nadie siga sujetando ese dato
            return x;
        }
    }
    // @fin

    // @parte lista
    class Nodo
    {
        public string Dato;
        public Nodo Antes, Despues;
        public Nodo(string dato) { Dato = dato; Antes = Despues = this; }
    }

    class Lista
    {
        readonly Nodo guardia = new(""); // un nodo sin dato: une el final con el principio

        static void Entre(Nodo a, string dato, Nodo b)
        {
            var n = new Nodo(dato) { Antes = a, Despues = b };
            a.Despues = b.Antes = n;
        }
        public void AlInicio(string dato) => Entre(guardia, dato, guardia.Despues);
        public void AlFinal(string dato) => Entre(guardia.Antes, dato, guardia);

        public bool Quita(string dato)
        {
            var n = guardia.Despues;
            while (n != guardia && n.Dato != dato) n = n.Despues;
            if (n == guardia) return false;
            n.Antes.Despues = n.Despues;
            n.Despues.Antes = n.Antes;
            return true;
        }

        public IEnumerable<string> Datos(bool alReves = false)
        {
            for (var n = alReves ? guardia.Antes : guardia.Despues; n != guardia; n = alReves ? n.Antes : n.Despues) yield return n.Dato;
        }
    }
    // @fin

    // @parte tabla
    class Par<V>(string llave, V valor)
    {
        public readonly string Llave = llave;
        public V Valor = valor;
    }

    class Tabla<V>
    {
        List<Par<V>>[] cubetas = Vacias(8);
        public int N;
        public int Cubetas => cubetas.Length;

        static List<Par<V>>[] Vacias(int cuantas) => [.. Enumerable.Range(0, cuantas).Select(_ => new List<Par<V>>())];

        List<Par<V>> Cubeta(string llave)
        {
            uint h = 0;
            foreach (char c in llave) h = h * 31 + c; // un uint da la vuelta solo al pasar de 2^32
            return cubetas[h % cubetas.Length];
        }

        public bool Pon(string llave, V valor)
        {
            var cubeta = Cubeta(llave);
            if (cubeta.Find(p => p.Llave == llave) is { } par)
            {
                par.Valor = valor;
                return false;
            }
            cubeta.Add(new(llave, valor));
            N++;
            if (N > 0.75 * cubetas.Length) Crece();
            return true;
        }

        void Crece()
        {
            var viejas = cubetas;
            cubetas = Vacias(2 * viejas.Length);
            foreach (var cubeta in viejas) foreach (var par in cubeta) Cubeta(par.Llave).Add(par); // cada llave cambia de sitio
        }

        public bool Lee(string llave, out V? valor)
        {
            var par = Cubeta(llave).Find(p => p.Llave == llave);
            valor = par is null ? default : par.Valor;
            return par is not null;
        }

        public bool Borra(string llave)
        {
            var cubeta = Cubeta(llave);
            int i = cubeta.FindIndex(p => p.Llave == llave);
            if (i < 0) return false;
            cubeta[i] = cubeta[^1]; // el último ocupa su lugar
            cubeta.RemoveAt(cubeta.Count - 1);
            N--;
            return true;
        }
    }
    // @fin

    // @parte monticulo
    class Monticulo
    {
        public readonly List<int> Xs = [];

        void Cambia(int i, int j) => (Xs[i], Xs[j]) = (Xs[j], Xs[i]);

        public void Mete(int x)
        {
            Xs.Add(x);
            for (int i = Xs.Count - 1; i > 0 && Xs[i] < Xs[(i - 1) / 2]; i = (i - 1) / 2) Cambia(i, (i - 1) / 2); // sube mientras gane a su padre
        }

        public int Saca()
        {
            int menor = Xs[0];
            Xs[0] = Xs[^1];
            Xs.RemoveAt(Xs.Count - 1);
            for (int i = 0, m = 0; ; i = m) // baja por el hijo menor
            {
                for (int h = 2 * i + 1; h <= 2 * i + 2; h++) if (h < Xs.Count && Xs[h] < Xs[m]) m = h;
                if (m == i) return menor;
                Cambia(i, m);
            }
        }
    }
    // @fin

    // @parte arbol
    class Hoja(int x)
    {
        public readonly int X = x;
        public Hoja? Izq, Der;
        public int Alto = 1;
    }

    static int Alto(Hoja? n) => n?.Alto ?? 0;

    static Hoja MideAlto(Hoja n)
    {
        n.Alto = 1 + Math.Max(Alto(n.Izq), Alto(n.Der));
        return n;
    }
    static Hoja GiraDerecha(Hoja n)
    {
        var s = n.Izq!;
        n.Izq = s.Der;
        s.Der = MideAlto(n);
        return MideAlto(s);
    }
    static Hoja GiraIzquierda(Hoja n)
    {
        var s = n.Der!;
        n.Der = s.Izq;
        s.Izq = MideAlto(n);
        return MideAlto(s);
    }

    static Hoja Mete(Hoja? n, int x)
    {
        if (n is null) return new Hoja(x);
        if (x < n.X) n.Izq = Mete(n.Izq, x);
        else if (x > n.X) n.Der = Mete(n.Der, x);
        MideAlto(n);
        if (Alto(n.Izq) - Alto(n.Der) > 1)
        {
            if (Alto(n.Izq!.Der) > Alto(n.Izq.Izq)) n.Izq = GiraIzquierda(n.Izq); // en zigzag: primero se endereza
            return GiraDerecha(n);
        }
        if (Alto(n.Der) - Alto(n.Izq) > 1)
        {
            if (Alto(n.Der!.Izq) > Alto(n.Der.Der)) n.Der = GiraDerecha(n.Der);
            return GiraIzquierda(n);
        }
        return n;
    }

    static bool Esta(Hoja? n, int x)
    {
        while (n is not null && n.X != x) n = x < n.X ? n.Izq : n.Der;
        return n is not null;
    }
    static List<int> EnOrden(Hoja? n) => n is null ? [] : [.. EnOrden(n.Izq), n.X, .. EnOrden(n.Der)];
    // @fin

    // @parte azar
    static string Azar(long s, int n)
    {
        var tabla = new Tabla<int>();
        var suya = new Dictionary<string, int>();
        var monticulo = new Monticulo();
        var suyo = new PriorityQueue<int, int>(); // el montículo que trae C#
        var conjunto = new SortedSet<int>();
        Hoja? raiz = null;
        for (int paso = 0; paso < n; paso++)
        {
            s = s * 48271 % 2147483647;
            int que = (int)(s % 5), x = (int)(s / 5 % 100); // pocas llaves: se repiten y se borran
            string k = x.ToString();
            if (que < 2)
            {
                tabla.Pon(k, paso);
                suya[k] = paso;
                raiz = Mete(raiz, x);
                conjunto.Add(x);
            }
            else if (que == 2)
            {
                if (tabla.Borra(k) != suya.Remove(k)) return $"la tabla falla al borrar en el paso {paso}";
            }
            else if (que == 3 || suyo.Count == 0)
            {
                monticulo.Mete(x);
                suyo.Enqueue(x, x);
            }
            else if (monticulo.Saca() != suyo.Dequeue()) return $"el monticulo falla en el paso {paso}";
            bool esta = tabla.Lee(k, out int mio), debe = suya.TryGetValue(k, out int bueno);
            if (esta != debe || mio != bueno || tabla.N != suya.Count) return $"la tabla falla en el paso {paso}";
            if (Esta(raiz, x) != conjunto.Contains(x)) return $"el arbol falla en el paso {paso}";
        }
        return EnOrden(raiz).SequenceEqual(conjunto) ? "bien" : "el arbol no esta en orden";
    }
    // @fin

    // @parte mide
    static long Cronometra(Action hace)
    {
        var mejor = TimeSpan.MaxValue;
        for (int vez = 0; vez < 3; vez++) // el mejor de tres: menos ruido
        {
            var t = Stopwatch.StartNew();
            hace();
            if (t.Elapsed < mejor) mejor = t.Elapsed;
        }
        return (long)Math.Round(mejor.TotalMilliseconds);
    }

    static string Mide(int n)
    {
        long mia = Cronometra(() => { var t = new Tabla<int>(); for (int i = 0; i < n; i++) t.Pon(i.ToString(), i); });
        long suya = Cronometra(() => { var t = new Dictionary<string, int>(); for (int i = 0; i < n; i++) t[i.ToString()] = i; });
        int[] datos = [.. Enumerable.Range(0, n).Select(i => (int)(i * 48271L % 65537))];
        long mio = Cronometra(() => { var m = new Monticulo(); foreach (int x in datos) m.Mete(x); while (m.Xs.Count > 0) m.Saca(); });
        long suyo = Cronometra(() => { var m = new PriorityQueue<int, int>(); foreach (int x in datos) m.Enqueue(x, x); while (m.Count > 0) m.Dequeue(); });
        return $"tabla: la mia {mia} ms, la del lenguaje {suya} ms\nmonticulo: el mio {mio} ms, el del lenguaje {suyo} ms";
    }
    // @fin

    static readonly Arreglo<string> arreglo = new();
    static readonly Lista lista = new();
    static readonly Tabla<string> tabla = new();
    static readonly Monticulo monticulo = new();
    static Hoja? arbol;
    static string Si(bool x) => x ? "si" : "no";
    static string Une<T>(IEnumerable<T> xs, string vacio = "") => string.Join(' ', xs) is var t && t == "" ? vacio : t;

    static string OrdenArreglo(string que, string[] xs)
    {
        try
        {
            if (que == "lee") return arreglo.Lee(int.Parse(xs[0]));
            if (que == "quita") return arreglo.Quita();
        }
        catch (ArgumentOutOfRangeException) { return que == "lee" ? "fuera" : "vacio"; }
        if (que == "muestra") return Une(Enumerable.Range(0, arreglo.N).Select(arreglo.Lee), "vacio");
        foreach (var x in xs) arreglo.Agrega(x);
        return $"tamano {arreglo.N} capacidad {arreglo.Capacidad}";
    }

    static string OrdenLista(string que, string[] xs)
    {
        if (que == "quita") return Si(lista.Quita(xs[0]));
        if (que is "muestra" or "reves") return Une(lista.Datos(que == "reves"), "vacia");
        if (que == "inicio") lista.AlInicio(xs[0]);
        else lista.AlFinal(xs[0]);
        return "";
    }

    static string OrdenMonticulo(string que, string[] xs)
    {
        if (que == "mete") foreach (var x in xs) monticulo.Mete(int.Parse(x));
        if (que == "mete") return "";
        if (monticulo.Xs.Count == 0) return "vacio";
        return que == "muestra" ? Une(monticulo.Xs) : $"{(que == "mira" ? monticulo.Xs[0] : monticulo.Saca())}";
    }

    static string OrdenArbol(string que, string[] xs)
    {
        if (que == "mete") foreach (var x in xs) arbol = Mete(arbol, int.Parse(x));
        return que switch { "mete" => "", "esta" => Si(Esta(arbol, int.Parse(xs[0]))), "altura" => $"{Alto(arbol)}", _ => Une(EnOrden(arbol)) };
    }

    static string Haz(string orden, string[] a) => orden switch
    {
        "arreglo" => OrdenArreglo(a[0], a[1..]),
        "lista" => OrdenLista(a[0], a[1..]),
        "tabla" => a[0] switch
        {
            "pon" => tabla.Pon(a[1], a[2]) ? "nueva" : "cambiada",
            "lee" => tabla.Lee(a[1], out var valor) ? valor! : "no esta",
            "borra" => Si(tabla.Borra(a[1])),
            _ => $"{tabla.N} de {tabla.Cubetas}",
        },
        "monticulo" => OrdenMonticulo(a[0], a[1..]),
        "arbol" => OrdenArbol(a[0], a[1..]),
        "azar" => Azar(long.Parse(a[0]), int.Parse(a[1])),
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
