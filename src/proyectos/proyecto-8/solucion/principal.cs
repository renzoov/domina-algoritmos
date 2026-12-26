// Base de datos clave-valor: solución.
using System.Buffers.Binary;
using System.Diagnostics;
using System.Globalization;
using System.Text;

static class Programa
{
    static long semilla = 2026;
    static int Azar(int tope) => (int)((semilla = semilla * 48271 % 2147483647) % tope);

    // Lo que saben hacer los tres
    interface IAlmacen
    {
        int Cuantas { get; }
        void Pon(string clave, string valor);
        string? Dame(string clave);
        bool Borra(string clave);
        List<(string Clave, string Valor)> Rango(string desde, string hasta);
        string Datos();
        void Cierra() { }
        long Trabajo { get; }
    }

    static int Compara(string a, string b) => string.CompareOrdinal(a, b); // letra a letra, sin las reglas de cada idioma

    // @parte hash
    class Pareja(string clave, string valor)
    {
        public readonly string Clave = clave;
        public string Valor = valor;
    }

    // Cubetas con listas. Cuando hay más de 3 claves por cada 4 cubetas, el doble de cubetas
    class Hash : IAlmacen
    {
        List<Pareja>[] cubetas = Vacias(8);
        public int Cuantas { get; private set; }
        public long Trabajo { get; private set; } // claves miradas

        static List<Pareja>[] Vacias(int n) => [.. Enumerable.Range(0, n).Select(_ => new List<Pareja>())];

        List<Pareja> Cubeta(string clave)
        {
            int h = 0;
            foreach (byte b in Encoding.UTF8.GetBytes(clave)) h = (h * 31 + b) % 1000003;
            return cubetas[h % cubetas.Length];
        }

        Pareja? Busca(string clave)
        {
            foreach (var p in Cubeta(clave))
            {
                Trabajo++;
                if (p.Clave == clave) return p;
            }
            return null;
        }

        public void Pon(string clave, string valor)
        {
            if (Busca(clave) is { } pareja)
            {
                pareja.Valor = valor;
                return;
            }
            Cubeta(clave).Add(new(clave, valor));
            if (++Cuantas * 4 <= cubetas.Length * 3) return;
            var viejas = cubetas;
            cubetas = Vacias(2 * viejas.Length);
            foreach (var p in viejas.SelectMany(c => c)) Cubeta(p.Clave).Add(p); // cada una puede cambiar de cubeta
        }

        public string? Dame(string clave) => Busca(clave)?.Valor;

        public bool Borra(string clave)
        {
            if (Busca(clave) is not { } pareja) return false;
            Cubeta(clave).Remove(pareja);
            Cuantas--;
            return true;
        }

        // Aquí no hay orden: hay que mirarlas todas
        public List<(string Clave, string Valor)> Rango(string desde, string hasta)
        {
            Trabajo += Cuantas;
            var dentro = cubetas.SelectMany(c => c).Where(p => Compara(desde, p.Clave) <= 0 && Compara(p.Clave, hasta) <= 0);
            return [.. dentro.OrderBy(p => p.Clave, StringComparer.Ordinal).Select(p => (p.Clave, p.Valor))];
        }

        public string Datos() => $"{Cuantas} claves, {cubetas.Length} cubetas, la mas llena {cubetas.Max(c => c.Count)}";
    }
    // @fin

    // @parte skip
    class Nodo(string clave, string valor)
    {
        public readonly string Clave = clave;
        public string Valor = valor;
        public readonly List<Nodo?> Sigue = []; // un siguiente por nivel
    }

    // Lista ordenada con atajos
    class Skip : IAlmacen
    {
        readonly Nodo cabeza = new("", "") { Sigue = { null } };
        public int Cuantas { get; private set; }
        public long Trabajo { get; private set; } // claves miradas

        // En cada nivel, el último nodo con clave menor
        Nodo[] Antes(string clave)
        {
            var sale = new Nodo[cabeza.Sigue.Count];
            var nodo = cabeza;
            for (int nivel = sale.Length - 1; nivel >= 0; nivel--)
            {
                while (nodo.Sigue[nivel] is { } otro)
                {
                    Trabajo++;
                    if (Compara(otro.Clave, clave) >= 0) break;
                    nodo = otro;
                }
                sale[nivel] = nodo;
            }
            return sale;
        }

        Nodo? Busca(string clave) => Antes(clave)[0].Sigue[0] is { } nodo && nodo.Clave == clave ? nodo : null;

        public void Pon(string clave, string valor)
        {
            var previos = Antes(clave);
            if (previos[0].Sigue[0] is { } nodo && nodo.Clave == clave)
            {
                nodo.Valor = valor;
                return;
            }
            int alto = 1;
            while (alto < 16 && Azar(2) > 0) alto++; // cara o cruz para subir un nivel
            var nuevo = new Nodo(clave, valor);
            for (int nivel = 0; nivel < alto; nivel++)
            {
                if (nivel == cabeza.Sigue.Count) cabeza.Sigue.Add(null); // un nivel más
                var previo = nivel < previos.Length ? previos[nivel] : cabeza;
                nuevo.Sigue.Add(previo.Sigue[nivel]);
                previo.Sigue[nivel] = nuevo;
            }
            Cuantas++;
        }

        public string? Dame(string clave) => Busca(clave)?.Valor;

        public bool Borra(string clave)
        {
            if (Busca(clave) is not { } nodo) return false;
            var previos = Antes(clave);
            for (int nivel = 0; nivel < nodo.Sigue.Count; nivel++) previos[nivel].Sigue[nivel] = nodo.Sigue[nivel];
            Cuantas--;
            return true;
        }
        // @fin

        // @parte rango
        // Se busca la primera y se sigue por el nivel de abajo
        public List<(string Clave, string Valor)> Rango(string desde, string hasta)
        {
            var sale = new List<(string, string)>();
            for (var nodo = Antes(desde)[0].Sigue[0]; nodo is not null && Compara(nodo.Clave, hasta) <= 0; nodo = nodo.Sigue[0])
            {
                Trabajo++;
                sale.Add((nodo.Clave, nodo.Valor));
            }
            return sale;
        }
        // @fin

        public string Datos() => $"{Cuantas} claves, {cabeza.Sigue.Count} niveles";
    }

    // @parte pagina
    const int LARGO_CLAVE = 15, LARGO_VALOR = 31; // y un byte más, que dice cuánto se usa

    // Una página. En una hoja, valores y la hoja siguiente. En un nodo interno, hijos
    class Pagina(int numero, bool hoja)
    {
        public readonly int Numero = numero;
        public readonly bool Hoja = hoja;
        public List<string> Claves = [], Valores = [];
        public List<int> Hijos = [];
        public int Sigue;
        public bool Sucio = true;
        public int Ancho => Hoja ? 48 : 20; // bytes por clave
    }

    static void PonTexto(Span<byte> b, string texto) => b[0] = (byte)Encoding.UTF8.GetBytes(texto, b[1..]);
    static string LeeTexto(ReadOnlySpan<byte> b) => Encoding.UTF8.GetString(b.Slice(1, b[0]));

    static byte[] ABytes(Pagina n, int tamano)
    {
        var b = new byte[tamano];
        b[0] = (byte)(n.Hoja ? 1 : 0);
        BinaryPrimitives.WriteUInt16BigEndian(b.AsSpan(1), (ushort)n.Claves.Count);
        BinaryPrimitives.WriteInt32BigEndian(b.AsSpan(3), n.Hoja ? n.Sigue : n.Hijos[0]);
        for (int i = 0; i < n.Claves.Count; i++)
        {
            var sitio = b.AsSpan(8 + i * n.Ancho, n.Ancho);
            PonTexto(sitio, n.Claves[i]);
            if (n.Hoja) PonTexto(sitio[16..], n.Valores[i]);
            else BinaryPrimitives.WriteInt32BigEndian(sitio[16..], n.Hijos[i + 1]);
        }
        return b;
    }

    static Pagina DeBytes(int numero, byte[] b)
    {
        var n = new Pagina(numero, b[0] == 1) { Sucio = false };
        int otro = BinaryPrimitives.ReadInt32BigEndian(b.AsSpan(3));
        if (n.Hoja) n.Sigue = otro;
        else n.Hijos.Add(otro);
        for (int i = 0; i < BinaryPrimitives.ReadUInt16BigEndian(b.AsSpan(1)); i++)
        {
            var sitio = b.AsSpan(8 + i * n.Ancho, n.Ancho);
            n.Claves.Add(LeeTexto(sitio));
            if (n.Hoja) n.Valores.Add(LeeTexto(sitio[16..]));
            else n.Hijos.Add(BinaryPrimitives.ReadInt32BigEndian(sitio[16..]));
        }
        return n;
    }
    // @fin

    // @parte cache
    // El archivo, partido en páginas iguales, con las últimas usadas en memoria
    class Paginas(FileStream archivo, int tamano, int caben)
    {
        readonly LinkedList<Pagina> memoria = []; // de la más olvidada a la más reciente
        readonly Dictionary<int, LinkedListNode<Pagina>> donde = []; // número -> su sitio en la lista
        public readonly int Tamano = tamano;
        public int Caben = caben, Leidas;

        public Pagina Lee(int numero)
        {
            if (!donde.TryGetValue(numero, out var sitio))
            {
                var b = new byte[Tamano];
                archivo.Position = (long)numero * Tamano;
                archivo.ReadExactly(b);
                Leidas++;
                return Recuerda(DeBytes(numero, b));
            }
            return Recuerda(sitio.Value);
        }

        // No escribe todavía: la marca como cambiada
        public void Guarda(Pagina n)
        {
            n.Sucio = true;
            Recuerda(n);
        }

        Pagina Recuerda(Pagina n)
        {
            if (donde.Remove(n.Numero, out var sitio)) memoria.Remove(sitio); // quitar y poner la deja la última
            donde[n.Numero] = memoria.AddLast(n);
            if (memoria.Count <= Caben) return n;
            var olvidada = memoria.First!.Value;
            memoria.RemoveFirst();
            donde.Remove(olvidada.Numero);
            Escribe(olvidada);
            return n;
        }

        void Escribe(Pagina n)
        {
            if (!n.Sucio) return;
            archivo.Position = (long)n.Numero * Tamano;
            archivo.Write(ABytes(n, Tamano));
            n.Sucio = false;
        }

        public void Vacia()
        {
            foreach (var n in memoria) Escribe(n);
            memoria.Clear();
            donde.Clear();
        }
    }
    // @fin

    // @parte arbol
    // La primera posición con clave mayor o igual; con pasa, la primera mayor
    static int Posicion(List<string> claves, string clave, bool pasa = false)
    {
        int a = 0, b = claves.Count;
        while (a < b)
        {
            int m = (a + b) / 2, cual = Compara(claves[m], clave);
            if (cual < 0 || (pasa && cual == 0)) a = m + 1;
            else b = m;
        }
        return a;
    }

    // Corta una lista y devuelve lo cortado
    static List<T> Corta<T>(List<T> xs, int desde)
    {
        var sale = xs[desde..];
        xs.RemoveRange(desde, xs.Count - desde);
        return sale;
    }

    // Árbol B+: los valores, solo en las hojas, y las hojas enlazadas
    class Disco : IAlmacen
    {
        readonly FileStream archivo;
        int raiz = 1, usadas = 2; // la página 0 es la portada
        public readonly Paginas Paginas;
        public int Cuantas { get; private set; }
        public long Trabajo => Paginas.Leidas;

        public Disco(string nombre, int tamano, int caben = 64) // uno nuevo
        {
            archivo = new(nombre, FileMode.Create, FileAccess.ReadWrite);
            Paginas = new(archivo, tamano, caben);
            Paginas.Guarda(new(1, true));
        }

        public static Disco Abre(string nombre, int caben = 64) => new(new FileStream(nombre, FileMode.Open, FileAccess.ReadWrite), caben);

        Disco(FileStream archivo, int caben)
        {
            this.archivo = archivo;
            var b = new byte[20];
            archivo.ReadExactly(b);
            int Numero(int donde) => BinaryPrimitives.ReadInt32BigEndian(b.AsSpan(donde));
            (raiz, Cuantas, usadas) = (Numero(8), Numero(12), Numero(16));
            Paginas = new(archivo, Numero(4), caben);
        }

        Pagina Hoja(string clave)
        {
            var n = Paginas.Lee(raiz);
            while (!n.Hoja) n = Paginas.Lee(n.Hijos[Posicion(n.Claves, clave, true)]);
            return n;
        }

        static bool Esta(Pagina n, int i, string clave) => i < n.Claves.Count && n.Claves[i] == clave;

        public string? Dame(string clave)
        {
            var n = Hoja(clave);
            int i = Posicion(n.Claves, clave);
            return Esta(n, i, clave) ? n.Valores[i] : null;
        }

        public void Pon(string clave, string valor)
        {
            if (Mete(raiz, clave, valor) is not var (sube, nueva)) return;
            var arriba = new Pagina(usadas++, false) { Claves = [sube], Hijos = [raiz, nueva] }; // se partió la raíz: el árbol crece por arriba
            Paginas.Guarda(arriba);
            raiz = arriba.Numero;
        }

        // Si la página se parte, devuelve la clave que sube y la página nueva
        (string Sube, int Nueva)? Mete(int numero, string clave, string valor)
        {
            var n = Paginas.Lee(numero);
            int i = Posicion(n.Claves, clave, !n.Hoja);
            if (!n.Hoja)
            {
                if (Mete(n.Hijos[i], clave, valor) is not var (sube, nueva)) return null;
                n.Claves.Insert(i, sube);
                n.Hijos.Insert(i + 1, nueva);
            }
            else if (Esta(n, i, clave)) n.Valores[i] = valor;
            else
            {
                n.Claves.Insert(i, clave);
                n.Valores.Insert(i, valor);
                Cuantas++;
            }
            (string, int)? sale = n.Claves.Count > (Paginas.Tamano - 8) / n.Ancho ? Parte(n) : null;
            Paginas.Guarda(n);
            return sale;
        }

        (string, int) Parte(Pagina n)
        {
            int m = n.Claves.Count / 2;
            string sube = n.Claves[m];
            var otra = new Pagina(usadas++, n.Hoja) { Claves = Corta(n.Claves, m) };
            if (n.Hoja) // en las hojas, la que sube también se queda
            {
                otra.Valores = Corta(n.Valores, m);
                (otra.Sigue, n.Sigue) = (n.Sigue, otra.Numero);
            }
            else
            {
                otra.Claves.RemoveAt(0);
                otra.Hijos = Corta(n.Hijos, m + 1);
            }
            Paginas.Guarda(otra);
            return (sube, otra.Numero);
        }

        // Se quita de su hoja. Las páginas no se juntan, aunque queden vacías
        public bool Borra(string clave)
        {
            var n = Hoja(clave);
            int i = Posicion(n.Claves, clave);
            if (!Esta(n, i, clave)) return false;
            n.Claves.RemoveAt(i);
            n.Valores.RemoveAt(i);
            Cuantas--;
            Paginas.Guarda(n);
            return true;
        }

        int Altura()
        {
            int alto = 1;
            for (var n = Paginas.Lee(raiz); !n.Hoja; n = Paginas.Lee(n.Hijos[0])) alto++;
            return alto;
        }

        public void Cierra()
        {
            Paginas.Vacia();
            var b = new byte[Paginas.Tamano];
            "DA8"u8.CopyTo(b);
            int[] portada = [Paginas.Tamano, raiz, Cuantas, usadas];
            for (int i = 0; i < 4; i++) BinaryPrimitives.WriteInt32BigEndian(b.AsSpan(4 + 4 * i), portada[i]);
            archivo.Position = 0;
            archivo.Write(b);
            archivo.Dispose();
        }
        // @fin

        // @parte rango_disco
        // Se baja una vez y se sigue de hoja en hoja
        public List<(string Clave, string Valor)> Rango(string desde, string hasta)
        {
            var sale = new List<(string, string)>();
            for (var n = Hoja(desde); ; n = Paginas.Lee(n.Sigue))
            {
                for (int i = 0; i < n.Claves.Count; i++)
                {
                    if (Compara(n.Claves[i], hasta) > 0) return sale;
                    if (Compara(n.Claves[i], desde) >= 0) sale.Add((n.Claves[i], n.Valores[i]));
                }
                if (n.Sigue == 0) return sale;
            }
        }
        // @fin

        public string Datos() => $"{Cuantas} claves, altura {Altura()}, {usadas} paginas de {Paginas.Tamano}";
    }

    static string ClaveAlAzar(int tope) => $"k{Azar(tope):D6}";
    static string[] ClavesAlAzar(int n) => [.. Enumerable.Range(0, n).Select(_ => ClaveAlAzar(1000000))];
    const string TEMPORAL = "temporal.db";

    // @parte prueba_cache
    // De cada 5 búsquedas, 4 son de unas pocas claves muy pedidas
    static string PruebaCache(int n)
    {
        var disco = new Disco(TEMPORAL, 512);
        var claves = ClavesAlAzar(n);
        foreach (var clave in claves) disco.Pon(clave, "v");
        string[] pide = [.. Enumerable.Range(0, 2000).Select(_ => claves[Azar(5) > 0 ? Azar(n / 50) : Azar(n)])];
        var sale = new List<string>();
        foreach (int caben in (int[])[2, 8, 32, 128])
        {
            disco.Paginas.Vacia();
            (disco.Paginas.Caben, disco.Paginas.Leidas) = (caben, 0);
            foreach (var clave in pide) disco.Dame(clave);
            sale.Add($"cache {caben}: {disco.Paginas.Leidas} leidas");
        }
        disco.Cierra();
        File.Delete(TEMPORAL);
        return string.Join('\n', sale);
    }
    // @fin

    // @parte compara
    static string ComparaTrabajo(int n)
    {
        var claves = ClavesAlAzar(n);
        string[] pide = [.. Enumerable.Range(0, 1000).Select(_ => claves[Azar(n)])];
        string[] orden = [.. claves.Distinct().Order(StringComparer.Ordinal)];
        string Uno(string nombre, string que, IAlmacen almacen)
        {
            foreach (var clave in claves) almacen.Pon(clave, "v");
            long antes = almacen.Trabajo;
            foreach (var clave in pide) almacen.Dame(clave);
            long despues = almacen.Trabajo;
            almacen.Rango(orden[orden.Length / 2], orden[orden.Length / 2 + 99]);
            long rango = almacen.Trabajo - despues;
            almacen.Cierra();
            return $"{nombre}: 1000 busquedas {despues - antes} {que}, rango {rango} {que}";
        }
        var sale = string.Join('\n', Uno("hash", "claves", new Hash()), Uno("skip", "claves", new Skip()), Uno("disco", "paginas", new Disco(TEMPORAL, 4096, 8)));
        File.Delete(TEMPORAL);
        return sale;
    }
    // @fin

    // @parte azar
    static string PruebaAzar(int n)
    {
        foreach (var nombre in (string[])["hash", "skip", "disco"])
        {
            IAlmacen almacen = nombre switch { "hash" => new Hash(), "skip" => new Skip(), _ => new Disco(TEMPORAL, 256, 3) };
            var espejo = new SortedDictionary<string, string>(StringComparer.Ordinal);
            for (int vez = 0; vez < n; vez++)
            {
                string clave = ClaveAlAzar(150);
                int que = Azar(20);
                bool bien = true;
                if (que < 11)
                {
                    almacen.Pon(clave, $"v{vez}");
                    espejo[clave] = $"v{vez}";
                }
                else if (que < 15) bien = almacen.Borra(clave) == espejo.Remove(clave);
                else if (que < 18) bien = almacen.Dame(clave) == espejo.GetValueOrDefault(clave);
                else if (que == 18)
                {
                    string hasta = ClaveAlAzar(150);
                    var quiero = espejo.Where(p => Compara(clave, p.Key) <= 0 && Compara(p.Key, hasta) <= 0).Select(p => (p.Key, p.Value));
                    bien = almacen.Rango(clave, hasta).SequenceEqual(quiero);
                }
                else if (nombre == "disco") // cerrar y volver a abrir no debe cambiar nada
                {
                    almacen.Cierra();
                    almacen = Disco.Abre(TEMPORAL, 3);
                }
                if (!bien || almacen.Cuantas != espejo.Count) return $"falla {nombre} en la {vez}: {clave}";
            }
            almacen.Cierra();
        }
        File.Delete(TEMPORAL);
        return "bien";
    }
    // @fin

    // @parte mide
    static string Mide(int n)
    {
        var claves = ClavesAlAzar(n);
        string Uno(string nombre, IAlmacen almacen)
        {
            var t = Stopwatch.StartNew();
            foreach (var clave in claves) almacen.Pon(clave, "v");
            double guardar = t.Elapsed.TotalMilliseconds;
            t.Restart();
            foreach (var clave in claves) almacen.Dame(clave);
            double buscar = t.Elapsed.TotalMilliseconds;
            almacen.Cierra();
            return $"{nombre}: guardar {guardar:F0} ms, buscar {buscar:F0} ms";
        }
        var sale = string.Join('\n', Uno("hash", new Hash()), Uno("skip", new Skip()), Uno("disco", new Disco(TEMPORAL, 4096)));
        File.Delete(TEMPORAL);
        return sale;
    }
    // @fin

    static IAlmacen almacen = new Hash();

    static string Pon(string clave, string valor)
    {
        if (almacen is Disco && (Encoding.UTF8.GetByteCount(clave) > LARGO_CLAVE || Encoding.UTF8.GetByteCount(valor) > LARGO_VALOR)) return "no cabe";
        almacen.Pon(clave, valor);
        return "";
    }
    static string Rango(string desde, string hasta)
    {
        var sale = almacen.Rango(desde, hasta);
        return sale.Count == 0 ? "ninguna" : string.Join('\n', sale.Select(p => $"{p.Clave} {p.Valor}"));
    }
    static string ConSemilla(string[] a, Func<int, string> hace)
    {
        semilla = long.Parse(a[0]);
        return hace(int.Parse(a[1]));
    }

    static string Haz(string orden, string[] a)
    {
        switch (orden)
        {
            case "crea":
                semilla = 2026; // los niveles de la skip list, siempre iguales
                almacen = a[0] switch { "hash" => new Hash(), "skip" => new Skip(), _ => new Disco(a[1], int.Parse(a[2])) };
                return "";
            case "abre": almacen = Disco.Abre(a[0]); return "";
            case "cierra": almacen.Cierra(); return "";
            case "pon": return Pon(a[0], string.Join(' ', a[1..]));
            case "dame": return almacen.Dame(a[0]) ?? "no esta";
            case "borra": return almacen.Borra(a[0]) ? "si" : "no";
            case "rango": return Rango(a[0], a[1]);
            case "datos": return almacen.Datos();
            case "cache": return ConSemilla(a, PruebaCache);
            case "compara": return ConSemilla(a, ComparaTrabajo);
            case "azar": return ConSemilla(a, PruebaAzar);
            case "mide": return ConSemilla(a, Mide);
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
