var cinco = new Nodo(5);
var tres = new Nodo(3, new Nodo(4, cinco));
var lista = new Nodo(1, new Nodo(2, tres));
Console.WriteLine(Mitad(lista)!.Valor);
Console.WriteLine(HayCiclo(lista) ? 1 : 0);
cinco.Siguiente = tres;
Console.WriteLine(HayCiclo(lista) ? 1 : 0);

// @mostrar
static Nodo? Mitad(Nodo? inicio)
{
    Nodo? lento = inicio, rapido = inicio;
    while (rapido?.Siguiente != null)
    {
        lento = lento!.Siguiente;
        rapido = rapido.Siguiente.Siguiente;
    }
    return lento;
}

static bool HayCiclo(Nodo? inicio)
{
    Nodo? lento = inicio, rapido = inicio;
    while (rapido?.Siguiente != null)
    {
        lento = lento!.Siguiente;
        rapido = rapido.Siguiente.Siguiente;
        if (lento == rapido) return true;
    }
    return false;
}
// @fin

class Nodo(int valor, Nodo? siguiente = null)
{
    public int Valor = valor;
    public Nodo? Siguiente = siguiente;
}
