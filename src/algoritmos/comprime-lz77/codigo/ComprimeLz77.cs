using System.Text;

var c = Comprime("tres tristes tigres");
Console.WriteLine(string.Concat(c.Select(p => p.Atras == 0 ? $"{p.Letra}" : $"({p.Atras},{p.Largo})")));
Console.WriteLine(Descomprime(c));

// @mostrar
static List<Pieza> Comprime(string t)
{
    const int Ventana = 32, Minimo = 3;
    var piezas = new List<Pieza>();
    for (int i = 0; i < t.Length;)
    {
        int mejor = 0, atras = 0;
        for (int j = Math.Max(0, i - Ventana); j < i; j++) // cada comienzo ya leído
        {
            int k = 0;
            while (i + k < t.Length && t[j + k] == t[i + k]) k++;
            if (k > mejor) (mejor, atras) = (k, i - j);
        }
        if (mejor >= Minimo)
        {
            piezas.Add(new(atras, mejor, ' ')); // vuelve «atras» y copia «mejor»
            i += mejor;
        }
        else piezas.Add(new(0, 1, t[i++])); // la letra tal cual
    }
    return piezas;
}

static string Descomprime(List<Pieza> piezas)
{
    var sale = new StringBuilder();
    foreach (var p in piezas)
    {
        if (p.Atras == 0) sale.Append(p.Letra);
        else for (int k = 0; k < p.Largo; k++) sale.Append(sale[^p.Atras]); // de una en una: puede pisarse
    }
    return sale.ToString();
}

record Pieza(int Atras, int Largo, char Letra); // si Atras es 0, es una letra
// @fin
