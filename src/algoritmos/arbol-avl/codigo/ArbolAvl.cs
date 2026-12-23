Nodo? raiz = null;
raiz = Insertar(raiz, 1);
raiz = Insertar(raiz, 2);
raiz = Insertar(raiz, 3);
raiz = Insertar(raiz, 4);
raiz = Insertar(raiz, 5);
raiz = Insertar(raiz, 6);
raiz = Insertar(raiz, 7);
Console.WriteLine(Alto(raiz));
Console.WriteLine(string.Join(" ", EnOrden(raiz)));

// @mostrar
static List<int> EnOrden(Nodo? n) => n == null ? [] : [.. EnOrden(n.Izq), n.Valor, .. EnOrden(n.Der)];

static int Alto(Nodo? n) => n?.Alto ?? -1;

static void Medir(Nodo n) => n.Alto = 1 + Math.Max(Alto(n.Izq), Alto(n.Der));

static Nodo RotarDerecha(Nodo n)
{
    Nodo sube = n.Izq!;
    n.Izq = sube.Der;
    sube.Der = n;
    Medir(n); // primero el que baja
    Medir(sube);
    return sube;
}

static Nodo RotarIzquierda(Nodo n)
{
    Nodo sube = n.Der!;
    n.Der = sube.Izq;
    sube.Izq = n;
    Medir(n);
    Medir(sube);
    return sube;
}

static Nodo Equilibrar(Nodo n)
{
    Medir(n);
    int resta = Alto(n.Izq) - Alto(n.Der);
    if (resta > 1) // pesa a la izquierda
    {
        if (Alto(n.Izq!.Izq) < Alto(n.Izq.Der)) n.Izq = RotarIzquierda(n.Izq); // era un zigzag
        return RotarDerecha(n);
    }
    if (resta < -1) // pesa a la derecha
    {
        if (Alto(n.Der!.Der) < Alto(n.Der.Izq)) n.Der = RotarDerecha(n.Der);
        return RotarIzquierda(n);
    }
    return n;
}

static Nodo Insertar(Nodo? n, int x)
{
    if (n == null) return new Nodo(x);
    if (x < n.Valor) n.Izq = Insertar(n.Izq, x);
    else if (x > n.Valor) n.Der = Insertar(n.Der, x);
    return Equilibrar(n); // lo único nuevo
}

class Nodo(int valor)
{
    public int Valor = valor, Alto = 0; // Alto se guarda para no recalcularla
    public Nodo? Izq, Der;
}
// @fin
