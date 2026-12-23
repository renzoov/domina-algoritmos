Nodo? raiz = null;
raiz = Insertar(raiz, 1);
raiz = Insertar(raiz, 2);
raiz = Insertar(raiz, 3);
raiz = Insertar(raiz, 4);
raiz = Insertar(raiz, 5);
raiz = Insertar(raiz, 6);
raiz = Insertar(raiz, 7);
Console.WriteLine(Negros(raiz));
Console.WriteLine(string.Join(" ", EnOrden(raiz)));

// @mostrar
static List<int> EnOrden(Nodo? n) => n == null ? [] : [.. EnOrden(n.Izq), n.Valor, .. EnOrden(n.Der)];

static bool EsRoja(Nodo? n) => n != null && n.Roja; // el vacío cuenta como negro

static Nodo RotarIzquierda(Nodo n)
{
    Nodo sube = n.Der!;
    n.Der = sube.Izq;
    sube.Izq = n;
    sube.Roja = n.Roja; // hereda el color
    n.Roja = true;
    return sube;
}

static Nodo RotarDerecha(Nodo n)
{
    Nodo sube = n.Izq!;
    n.Izq = sube.Der;
    sube.Der = n;
    sube.Roja = n.Roja;
    n.Roja = true;
    return sube;
}

static Nodo Mete(Nodo? n, int x)
{
    if (n == null) return new Nodo(x);
    if (x < n.Valor) n.Izq = Mete(n.Izq, x);
    else if (x > n.Valor) n.Der = Mete(n.Der, x);
    if (EsRoja(n.Der) && !EsRoja(n.Izq)) n = RotarIzquierda(n); // rojo a la derecha
    if (EsRoja(n.Izq) && EsRoja(n.Izq!.Izq)) n = RotarDerecha(n); // dos rojos seguidos
    if (EsRoja(n.Izq) && EsRoja(n.Der))
    {
        n.Roja = true; // el rojo sube
        n.Izq!.Roja = n.Der!.Roja = false;
    }
    return n;
}

static Nodo Insertar(Nodo? raiz, int x)
{
    raiz = Mete(raiz, x);
    raiz.Roja = false; // la raíz, siempre negra
    return raiz;
}

// Por cualquier camino da lo mismo
static int Negros(Nodo? n) => n == null ? 0 : Negros(n.Izq) + (n.Roja ? 0 : 1);

class Nodo(int valor)
{
    public int Valor = valor;
    public bool Roja = true; // los nuevos entran en rojo
    public Nodo? Izq, Der;
}
// @fin
