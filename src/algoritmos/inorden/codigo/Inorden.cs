Nodo? raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
Console.WriteLine(string.Join(" ", Inorden(raiz)));
Console.WriteLine(string.Join(" ", ConPila(raiz)));

// @mostrar
static List<int> Inorden(Nodo? raiz)
{
    List<int> sale = [];
    void Visita(Nodo? n)
    {
        if (n == null) return;
        Visita(n.Izq);
        sale.Add(n.Valor); // el nodo, en medio
        Visita(n.Der);
    }
    Visita(raiz);
    return sale;
}

static List<int> ConPila(Nodo? raiz)
{
    List<int> sale = [];
    Stack<Nodo> pila = new();
    Nodo? n = raiz;
    while (n != null || pila.Count > 0)
    {
        while (n != null) // baja por la izquierda
        {
            pila.Push(n);
            n = n.Izq;
        }
        n = pila.Pop();
        sale.Add(n.Valor);
        n = n.Der; // y ahora, su derecha
    }
    return sale;
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
