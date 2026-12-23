Nodo? raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
Console.WriteLine(string.Join(" ", Postorden(raiz)));
Console.WriteLine(Suma(raiz));

// @mostrar
static List<int> Postorden(Nodo? raiz)
{
    List<int> sale = [];
    void Visita(Nodo? n)
    {
        if (n == null) return;
        Visita(n.Izq);
        Visita(n.Der);
        sale.Add(n.Valor); // el nodo, al final
    }
    Visita(raiz);
    return sale;
}

static int Suma(Nodo? n) =>
    n == null ? 0 : Suma(n.Izq) + Suma(n.Der) + n.Valor;

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
