using System.Text;

var bits = Escribe("banana");
Console.WriteLine(bits);
Console.WriteLine(Lee(bits));

// @mostrar
static Dictionary<char, string> Codigo() => new() { ['a'] = "0", ['n'] = "10", ['b'] = "11" };

static string Escribe(string texto) => string.Concat(texto.Select(c => Codigo()[c])); // sin separadores

static string Lee(string bits)
{
    var raiz = new Nodo(); // el árbol sale de los códigos
    foreach (var (letra, codigo) in Codigo())
    {
        var x = raiz;
        foreach (char b in codigo) x = x.Ramas[b - '0'] ??= new Nodo();
        x.Letra = letra; // la hoja guarda la letra
    }
    var sale = new StringBuilder();
    var n = raiz;
    foreach (char b in bits)
    {
        n = n.Ramas[b - '0']!; // se baja una rama por bit
        if (n.Letra is char c) // hoja: una letra, y vuelta a la raíz
        {
            sale.Append(c);
            n = raiz;
        }
    }
    return sale.ToString();
}

class Nodo
{
    public char? Letra; // solo en las hojas
    public Nodo?[] Ramas = new Nodo?[2];
}
// @fin
