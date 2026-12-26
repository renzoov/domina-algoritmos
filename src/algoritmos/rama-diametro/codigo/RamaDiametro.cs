Console.WriteLine(Diametro(new Nodo(1, new Nodo(2, new Nodo(4, new Nodo(6)), new Nodo(5, null, new Nodo(7))))));

// @mostrar
static int Diametro(Nodo? raiz)
{
    int mejor = 0;
    int Hondo(Nodo? n) // ramas hasta su hoja más lejana
    {
        if (n == null) return -1;
        int izq = Hondo(n.Izq) + 1, der = Hondo(n.Der) + 1;
        mejor = Math.Max(mejor, izq + der); // el camino que gira en n
        return Math.Max(izq, der); // arriba solo puede subir un lado
    }
    Hondo(raiz);
    return mejor;
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
