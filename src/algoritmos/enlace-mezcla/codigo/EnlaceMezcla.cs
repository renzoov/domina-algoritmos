var sale = new List<int>();
var a = new Nodo(1, new Nodo(4, new Nodo(6)));
var b = new Nodo(2, new Nodo(3, new Nodo(7)));
for (var n = Mezclar(a, b); n != null; n = n.Sig) sale.Add(n.Valor);
Console.WriteLine(string.Join(" ", sale));

// @mostrar
static Nodo? Mezclar(Nodo? a, Nodo? b)
{
    var centinela = new Nodo(0);
    var ultimo = centinela;
    while (a != null && b != null)
    {
        if (b.Valor < a.Valor) (a, b) = (b, a); // el menor de los dos, siempre en a
        ultimo.Sig = a; // se engancha
        ultimo = a;
        a = a.Sig;
    }
    ultimo.Sig = a ?? b; // lo que quede, entero
    return centinela.Sig;
}

class Nodo(int valor, Nodo? sig = null)
{
    public int Valor = valor;
    public Nodo? Sig = sig;
}
// @fin
