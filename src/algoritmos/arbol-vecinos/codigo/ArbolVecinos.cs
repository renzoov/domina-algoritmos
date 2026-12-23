Nodo? raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
Console.WriteLine(Minimo(raiz));
Console.WriteLine(Sucesor(raiz, 8));
Console.WriteLine(Predecesor(raiz, 8));

// @mostrar
static int Minimo(Nodo n)
{
    while (n.Izq != null) n = n.Izq;
    return n.Valor;
}

static int Sucesor(Nodo? n, int x)
{
    int mejor = -1; // -1: no hay ninguno mayor
    while (n != null)
    {
        if (n.Valor > x)
        {
            mejor = n.Valor; // sirve; ¿habrá uno más cercano?
            n = n.Izq;
        }
        else n = n.Der;
    }
    return mejor;
}

static int Predecesor(Nodo? n, int x)
{
    int mejor = -1;
    while (n != null)
    {
        if (n.Valor < x)
        {
            mejor = n.Valor;
            n = n.Der;
        }
        else n = n.Izq;
    }
    return mejor;
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
