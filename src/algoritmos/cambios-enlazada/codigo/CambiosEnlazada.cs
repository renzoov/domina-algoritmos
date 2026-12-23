Nodo? inicio = new Nodo(7, new Nodo(3, new Nodo(9)));
InsertarDespues(inicio.Siguiente!, 5);
inicio = Borrar(inicio, 7);
for (Nodo? nodo = inicio; nodo != null; nodo = nodo.Siguiente) Console.WriteLine(nodo.Valor);

// @mostrar
static void InsertarDespues(Nodo nodo, int valor)
{
    nodo.Siguiente = new Nodo(valor, nodo.Siguiente);
}

static Nodo? Borrar(Nodo? inicio, int valor)
{
    if (inicio == null) return null;
    if (inicio.Valor == valor) return inicio.Siguiente;
    Nodo anterior = inicio;
    while (anterior.Siguiente != null)
    {
        if (anterior.Siguiente.Valor == valor)
        {
            anterior.Siguiente = anterior.Siguiente.Siguiente;
            break;
        }
        anterior = anterior.Siguiente;
    }
    return inicio;
}

class Nodo(int valor, Nodo? siguiente = null)
{
    public int Valor = valor;
    public Nodo? Siguiente = siguiente;
}
// @fin
