Nodo? raiz = null;
raiz = Insertar(raiz, 1);
raiz = Insertar(raiz, 2);
raiz = Insertar(raiz, 3);
raiz = Insertar(raiz, 4);
raiz = Insertar(raiz, 5);
raiz = Insertar(raiz, 6);
raiz = Insertar(raiz, 7);
Console.WriteLine(Altura(raiz));
Console.WriteLine(string.Join(" ", EnOrden(raiz)));

// @mostrar
static List<int> EnOrden(Nodo? n) => n == null ? [] : [.. EnOrden(n.Izq), n.Valor, .. EnOrden(n.Der)];

static Nodo RotarDerecha(Nodo n)
{
    Nodo sube = n.Izq!;
    n.Izq = sube.Der;
    sube.Der = n;
    return sube;
}

static Nodo RotarIzquierda(Nodo n)
{
    Nodo sube = n.Der!;
    n.Der = sube.Izq;
    sube.Izq = n;
    return sube;
}

static Nodo Insertar(Nodo? n, int x)
{
    if (n == null) return new Nodo(x);
    if (x < n.Valor)
    {
        n.Izq = Insertar(n.Izq, x);
        if (n.Izq.Prio > n.Prio) return RotarDerecha(n); // el hijo manda más: sube
    }
    else if (x > n.Valor)
    {
        n.Der = Insertar(n.Der, x);
        if (n.Der.Prio > n.Prio) return RotarIzquierda(n);
    }
    return n;
}

static int Altura(Nodo? n) => n == null ? -1 : 1 + Math.Max(Altura(n.Izq), Altura(n.Der));

class Nodo(int valor)
{
    public int Valor = valor;
    public Nodo? Izq, Der;
    // Aquí iría Random.Shared.Next(). Con esta cuenta sale siempre lo mismo
    public int Prio = valor * 40503 % 65536;
}
// @fin
