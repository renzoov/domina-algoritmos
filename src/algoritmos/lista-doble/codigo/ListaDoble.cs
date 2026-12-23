var lista = new ListaDoble();
lista.Agregar(7);
Nodo medio = lista.Agregar(3);
lista.Agregar(9);
lista.Quitar(medio);
for (Nodo? nodo = lista.Fin; nodo != null; nodo = nodo.Anterior) Console.WriteLine(nodo.Valor);

// @mostrar
class Nodo(int valor)
{
    public int Valor = valor;
    public Nodo? Anterior, Siguiente;
}

class ListaDoble
{
    public Nodo? Inicio, Fin;

    public Nodo Agregar(int valor)
    {
        var nodo = new Nodo(valor) { Anterior = Fin };
        if (Fin == null) Inicio = nodo;
        else Fin.Siguiente = nodo;
        Fin = nodo;
        return nodo;
    }

    public void Quitar(Nodo nodo)
    {
        if (nodo.Anterior == null) Inicio = nodo.Siguiente;
        else nodo.Anterior.Siguiente = nodo.Siguiente;
        if (nodo.Siguiente == null) Fin = nodo.Anterior;
        else nodo.Siguiente.Anterior = nodo.Anterior;
    }
}
// @fin
