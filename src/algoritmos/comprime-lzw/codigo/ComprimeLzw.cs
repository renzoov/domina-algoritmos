using System.Text;

var c = Comprime("ABABABA", "AB");
Console.WriteLine(string.Join(" ", c));
Console.WriteLine(Descomprime(c, "AB"));

// @mostrar
static List<int> Comprime(string t, string letras)
{
    var dic = new Dictionary<string, int>();
    foreach (char c in letras) dic[$"{c}"] = dic.Count;
    var sale = new List<int>();
    var w = "";
    foreach (char c in t)
    {
        if (dic.ContainsKey(w + c)) w += c; // se alarga mientras se conozca
        else
        {
            sale.Add(dic[w]);
            dic[w + c] = dic.Count; // entrada nueva: lo conocido y una letra más
            w = $"{c}";
        }
    }
    sale.Add(dic[w]);
    return sale;
}

static string Descomprime(List<int> codigos, string letras)
{
    var dic = letras.Select(c => $"{c}").ToList();
    var w = dic[codigos[0]];
    var sale = new StringBuilder(w);
    foreach (int k in codigos.Skip(1))
    {
        var e = k < dic.Count ? dic[k] : w + w[0]; // el código que aún se está creando
        sale.Append(e);
        dic.Add(w + e[0]); // la misma entrada que creó el otro
        w = e;
    }
    return sale.ToString();
}
// @fin
