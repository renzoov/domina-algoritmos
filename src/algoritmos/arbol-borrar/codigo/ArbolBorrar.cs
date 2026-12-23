Nodo? raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
raiz = Borrar(raiz, 4);
Console.WriteLine(string.Join(" ", EnOrden(raiz)));
raiz = Borrar(raiz, 10);
Console.WriteLine(string.Join(" ", EnOrden(raiz)));
raiz = Borrar(raiz, 3);
Console.WriteLine(string.Join(" ", EnOrden(raiz)));

// @mostrar
static List<int> EnOrden(Nodo? n) => n == null ? [] : [.. EnOrden(n.Izq), n.Valor, .. EnOrden(n.Der)];

static Nodo? Borrar(Nodo? n, int x)
{
    if (n == null) return null; // no estaba
    if (x < n.Valor) n.Izq = Borrar(n.Izq, x);
    else if (x > n.Valor) n.Der = Borrar(n.Der, x);
    else if (n.Izq == null) return n.Der; // cero hijos, o solo el derecho
    else if (n.Der == null) return n.Izq; // solo el izquierdo
    else // dos: sube el menor de la derecha
    {
        Nodo menor = n.Der;
        while (menor.Izq != null) menor = menor.Izq;
        n.Valor = menor.Valor;
        n.Der = Borrar(n.Der, menor.Valor);
    }
    return n;
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
