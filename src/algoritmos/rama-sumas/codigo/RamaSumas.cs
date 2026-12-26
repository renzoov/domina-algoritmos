Console.WriteLine(Caminos(new Nodo(10, new Nodo(5, new Nodo(3, new Nodo(3), new Nodo(-2)), new Nodo(2, null, new Nodo(1))), new Nodo(-3, null, new Nodo(11))), 8));

// @mostrar
static int Caminos(Nodo? raiz, int k)
{
    var vistas = new Dictionary<int, int> { [0] = 1 }; // sumas desde la raíz, solo de esta rama
    int Baja(Nodo? n, int suma)
    {
        if (n == null) return 0;
        suma += n.Valor;
        int cuantos = vistas.GetValueOrDefault(suma - k); // caminos que acaban en n
        vistas[suma] = vistas.GetValueOrDefault(suma) + 1;
        cuantos += Baja(n.Izq, suma) + Baja(n.Der, suma);
        vistas[suma]--; // al salir, se borra la huella
        return cuantos;
    }
    return Baja(raiz, 0);
}

class Nodo(int valor, Nodo? izq = null, Nodo? der = null)
{
    public int Valor = valor;
    public Nodo? Izq = izq, Der = der;
}
// @fin
