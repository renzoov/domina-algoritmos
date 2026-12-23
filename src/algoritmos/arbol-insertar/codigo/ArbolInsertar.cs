Nodo? raiz = null;
raiz = Insertar(raiz, 8);
raiz = Insertar(raiz, 3);
raiz = Insertar(raiz, 10);
raiz = Insertar(raiz, 1);
raiz = Insertar(raiz, 6);
raiz = Insertar(raiz, 3);
Console.WriteLine(string.Join(" ", EnOrden(raiz)));

// @mostrar
static List<int> EnOrden(Nodo? n) => n == null ? [] : [.. EnOrden(n.Izq), n.Valor, .. EnOrden(n.Der)];

static Nodo Insertar(Nodo? n, int x)
{
    if (n == null) return new Nodo(x); // aquí hay un hueco: es su sitio
    if (x < n.Valor) n.Izq = Insertar(n.Izq, x);
    else if (x > n.Valor) n.Der = Insertar(n.Der, x);
    return n; // si ya estaba, no cambia nada
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
