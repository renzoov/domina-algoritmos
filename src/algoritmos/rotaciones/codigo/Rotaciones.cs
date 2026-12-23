Nodo? raiz = new Nodo(6, new Nodo(4, new Nodo(2), new Nodo(5)), new Nodo(7));
Console.WriteLine(string.Join(" ", Preorden(raiz)));
raiz = RotarDerecha(raiz);
Console.WriteLine(string.Join(" ", Preorden(raiz)));
raiz = RotarIzquierda(raiz);
Console.WriteLine(string.Join(" ", Preorden(raiz)));

// @mostrar
static Nodo RotarDerecha(Nodo n)
{
    Nodo? sube = n.Izq;
    if (sube == null) return n;
    n.Izq = sube.Der; // el del medio cambia de padre
    sube.Der = n;
    return sube; // la nueva raíz
}

static Nodo RotarIzquierda(Nodo n)
{
    Nodo? sube = n.Der;
    if (sube == null) return n;
    n.Der = sube.Izq;
    sube.Izq = n;
    return sube;
}

static List<int> Preorden(Nodo? n) =>
    n == null ? [] : [n.Valor, .. Preorden(n.Izq), .. Preorden(n.Der)];

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
