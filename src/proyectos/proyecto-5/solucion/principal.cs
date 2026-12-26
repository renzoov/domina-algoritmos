// Compresor de archivos: solución.
using System.Diagnostics;
using System.Globalization;
using System.IO.Compression;
using System.Text;

static class Programa
{
    // @parte bytes
    static string Dos(byte b) => b.ToString("x2");
    // Un byte, para leerlo: la letra si se puede ver, y si no, en hexadecimal
    static string Nombre(byte b) => b is >= 33 and <= 126 ? ((char)b).ToString() : Dos(b);
    static string Hexadecimal(byte[] datos) => Convert.ToHexStringLower(datos);
    static byte[] DesdeHexadecimal(string texto) => Convert.FromHexString(texto);
    // @fin

    // @parte huffman
    // De cada byte que aparece, cuántos bits mide su código
    static SortedDictionary<byte, int> Largos(byte[] datos)
    {
        var largo = new SortedDictionary<byte, int>();
        var monton = new PriorityQueue<byte[], (int Veces, int Turno)>(); // sale el de menos veces y, si empatan, el de menor turno
        foreach (var (b, veces) in datos.CountBy(b => b))
        {
            largo[b] = 0;
            monton.Enqueue([b], (veces, b));
        }
        if (largo.Count == 1) largo[datos[0]] = 1;
        for (int turno = 256; monton.Count > 1; turno++)
        {
            monton.TryDequeue(out var a, out var va);
            monton.TryDequeue(out var b, out var vb);
            byte[] hojas = [.. a!, .. b!];
            foreach (byte h in hojas) largo[h]++; // todos bajan un piso
            monton.Enqueue(hojas, (va.Veces + vb.Veces, turno));
        }
        return largo;
    }

    // Los códigos, solo a partir de los largos: por orden, sumando uno
    static OrderedDictionary<byte, string> Codigos(SortedDictionary<byte, int> largo)
    {
        var sale = new OrderedDictionary<byte, string>();
        long codigo = 0;
        int antes = 0;
        foreach (var (b, n) in largo.OrderBy(x => x.Value)) // OrderBy no cambia el orden de los que empatan
        {
            codigo <<= n - antes;
            sale[b] = Convert.ToString(codigo, 2).PadLeft(n, '0');
            codigo++;
            antes = n;
        }
        return sale;
    }
    // @fin

    // @parte lz77
    const int VENTANA = 4096, MINIMO = 3, MAXIMO = 18, INTENTOS = 64;

    // Una copia de largo bytes o, con distancia 0, un byte suelto
    record struct Ficha(int Distancia, int Largo, byte Suelto);

    static List<Ficha> Fichas(byte[] datos)
    {
        var vistos = new Dictionary<int, List<int>>(); // trío de bytes -> posiciones
        var sale = new List<Ficha>();
        int Trio(int i) => datos[i] << 16 | datos[i + 1] << 8 | datos[i + 2];
        for (int i = 0; i < datos.Length;)
        {
            int mejor = 0, distancia = 0;
            List<int> donde = i + 2 < datos.Length ? vistos.GetValueOrDefault(Trio(i)) ?? [] : [];
            for (int k = donde.Count - 1; k >= Math.Max(0, donde.Count - INTENTOS) && i - donde[k] <= VENTANA; k--)
            {
                int n = 0;
                while (n < MAXIMO && i + n < datos.Length && datos[donde[k] + n] == datos[i + n]) n++;
                if (n > mejor) (mejor, distancia) = (n, i - donde[k]);
            }
            sale.Add(mejor >= MINIMO ? new(distancia, mejor, 0) : new(0, 1, datos[i]));
            for (int fin = i + sale[^1].Largo; i < fin; i++)
            {
                if (i + 2 >= datos.Length) continue;
                if (!vistos.TryGetValue(Trio(i), out var suyas)) vistos[Trio(i)] = suyas = [];
                suyas.Add(i);
            }
        }
        return sale;
    }

    static byte[] Deshace(List<Ficha> fichas)
    {
        var sale = new List<byte>();
        foreach (var f in fichas)
        {
            if (f.Distancia == 0) sale.Add(f.Suelto);
            else for (int k = 0; k < f.Largo; k++) sale.Add(sale[^f.Distancia]); // byte a byte: la copia puede pisarse a sí misma
        }
        return [.. sale];
    }
    // @fin

    // @parte junta
    // Grupos de 8 fichas. Delante, un byte que dice cuáles son copias
    static byte[] LzABytes(byte[] datos)
    {
        var sale = new List<byte>();
        foreach (var ocho in Fichas(datos).Chunk(8))
        {
            int marca = sale.Count;
            sale.Add(0);
            for (int k = 0; k < ocho.Length; k++)
            {
                var f = ocho[k];
                if (f.Distancia == 0)
                {
                    sale.Add(f.Suelto);
                    continue;
                }
                sale[marca] |= (byte)(1 << k);
                int junto = f.Distancia - 1 << 4 | f.Largo - MINIMO; // 12 bits de distancia y 4 de largo
                sale.AddRange([(byte)(junto >> 8), (byte)junto]);
            }
        }
        return [.. sale];
    }

    static byte[] BytesALz(byte[] datos)
    {
        var fichas = new List<Ficha>();
        for (int i = 0; i < datos.Length;)
        {
            int marca = datos[i++];
            for (int k = 0; k < 8 && i < datos.Length; k++)
            {
                if ((marca >> k & 1) == 0)
                {
                    fichas.Add(new(0, 1, datos[i++]));
                    continue;
                }
                int junto = datos[i] << 8 | datos[i + 1];
                fichas.Add(new((junto >> 4) + 1, (junto & 15) + MINIMO, 0));
                i += 2;
            }
        }
        return Deshace(fichas);
    }

    // Cuántos bytes son, la tabla de largos y los bits, de ocho en ocho
    static byte[] HuffABytes(byte[] datos)
    {
        int n = datos.Length;
        List<byte> sale = [(byte)(n >> 24), (byte)(n >> 16), (byte)(n >> 8), (byte)n];
        if (n == 0) return [.. sale];
        var largo = Largos(datos);
        var codigo = Codigos(largo);
        sale.Add((byte)(largo.Count - 1));
        foreach (var (b, bits) in largo) sale.AddRange([b, (byte)bits]);
        var todos = string.Concat(datos.Select(b => codigo[b]));
        for (int i = 0; i < todos.Length; i += 8)
        {
            sale.Add(Convert.ToByte(todos[i..Math.Min(i + 8, todos.Length)].PadRight(8, '0'), 2)); // se rellena hasta completar el último byte
        }
        return [.. sale];
    }

    static byte[] BytesAHuff(byte[] datos)
    {
        int total = datos[0] << 24 | datos[1] << 16 | datos[2] << 8 | datos[3];
        if (total == 0) return [];
        int fin = 5 + 2 * (datos[4] + 1);
        var largo = new SortedDictionary<byte, int>();
        for (int i = 5; i < fin; i += 2) largo[datos[i]] = datos[i + 1];
        var deCodigo = Codigos(largo).ToDictionary(x => x.Value, x => x.Key);
        var sale = new List<byte>();
        string llevo = "";
        foreach (byte x in datos.Skip(fin))
        {
            foreach (char bit in x.ToString("b8"))
            {
                llevo += bit;
                if (sale.Count == total || !deCodigo.TryGetValue(llevo, out byte b)) continue;
                sale.Add(b);
                llevo = "";
            }
        }
        return [.. sale];
    }

    static byte[] Firma => "DA1"u8.ToArray();
    static byte[] Comprime(byte[] datos) => [.. Firma, .. HuffABytes(LzABytes(datos))];
    static byte[] Descomprime(byte[] datos)
    {
        if (!datos.AsSpan().StartsWith(Firma)) throw new InvalidDataException("no es un archivo de este programa");
        return BytesALz(BytesAHuff(datos[3..]));
    }
    // @fin

    // @parte etapas
    static string Etapas(byte[] datos)
    {
        string Pon(string que, byte[] x) => $"{que} {x.Length} bytes, {100L * x.Length / Math.Max(1, datos.Length)}%";
        return string.Join('\n', Pon("original", datos), Pon("solo lz77", LzABytes(datos)), Pon("solo huffman", HuffABytes(datos)), Pon("los dos", Comprime(datos)));
    }
    // @fin

    // @parte azar
    static string Azar(long s, int n)
    {
        int Dado(int tope) => (int)((s = s * 48271 % 2147483647) % tope);
        int[] letras = [1, 2, 4, 256]; // todo igual, casi igual, pocas letras, ruido
        for (int vez = 0; vez < n; vez++)
        {
            var datos = new byte[Dado(300)];
            for (int i = 0; i < datos.Length; i++) datos[i] = (byte)Dado(letras[vez % 4]);
            if (!Descomprime(Comprime(datos)).SequenceEqual(datos)) return $"falla en el {vez}: {Hexadecimal(datos)}";
        }
        return "bien";
    }
    // @fin

    // @parte gzip
    static byte[] Gzip(byte[] datos)
    {
        using var sale = new MemoryStream();
        using (var gzip = new GZipStream(sale, CompressionLevel.SmallestSize)) gzip.Write(datos); // al cerrarse escribe lo que falta
        return sale.ToArray();
    }

    static string ComparaGzip(byte[] datos)
    {
        string Mide(Func<byte[], byte[]> hace)
        {
            var t = Stopwatch.StartNew();
            int n = hace(datos).Length;
            return $"{n} bytes en {t.Elapsed.TotalMilliseconds:F0} ms";
        }
        return $"mio {Mide(Comprime)}\ngzip {Mide(Gzip)}";
    }
    // @fin

    static string OrdenHuffman(byte[] datos)
    {
        var codigo = Codigos(Largos(datos));
        var filas = codigo.Select(x => $"{Nombre(x.Key)} {datos.Count(b => b == x.Key)} {x.Value}");
        return string.Join('\n', [.. filas, $"{8 * datos.Length} bits -> {datos.Sum(b => codigo[b].Length)}"]);
    }
    static string Guarda(string archivo, string destino)
    {
        byte[] datos = File.ReadAllBytes(archivo), sale = Comprime(datos);
        File.WriteAllBytes(destino, sale);
        return $"{datos.Length} -> {sale.Length} bytes";
    }
    static string Abre(string archivo, string destino)
    {
        try
        {
            var datos = Descomprime(File.ReadAllBytes(archivo));
            File.WriteAllBytes(destino, datos);
            return $"{datos.Length} bytes";
        }
        catch (InvalidDataException e) { return e.Message; }
    }

    static string Haz(string orden, string[] a)
    {
        var texto = Encoding.UTF8.GetBytes(string.Join(' ', a));
        return orden switch
        {
            "bytes" => string.Join(' ', texto.Select(Dos)),
            "huffman" => OrdenHuffman(texto),
            "lz77" => string.Join(' ', Fichas(texto).Select(f => f.Distancia == 0 ? Nombre(f.Suelto) : $"({f.Distancia},{f.Largo})")),
            "comprime" => Hexadecimal(Comprime(texto)),
            "descomprime" => Encoding.UTF8.GetString(Descomprime(DesdeHexadecimal(a[0]))),
            "guarda" => Guarda(a[0], a[1]),
            "abre" => Abre(a[0], a[1]),
            "iguales" => File.ReadAllBytes(a[0]).SequenceEqual(File.ReadAllBytes(a[1])) ? "si" : "no",
            "etapas" => Etapas(File.ReadAllBytes(a[0])),
            "azar" => Azar(long.Parse(a[0]), int.Parse(a[1])),
            "gzip" => ComparaGzip(File.ReadAllBytes(a[0])),
            _ => "no conozco esa orden",
        };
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
