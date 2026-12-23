var cola = new Cola();
cola.Meter(7);
cola.Meter(3);
Console.WriteLine(cola.Sacar());
Console.WriteLine(cola.Sacar());
cola.Meter(9);
Console.WriteLine(cola.Sacar());

// @mostrar
class Nodo(int valor)
{
    public int Valor = valor;
    public Nodo? Siguiente;
}

class Cola
{
    private Nodo? frente;
    private Nodo? final;

    public void Meter(int valor)
    {
        var nuevo = new Nodo(valor);
        if (final == null) frente = nuevo; // estaba vacía
        else final.Siguiente = nuevo;
        final = nuevo;
    }

    public int Sacar()
    {
        if (frente == null) throw new InvalidOperationException("la cola está vacía");
        int valor = frente.Valor;
        frente = frente.Siguiente;
        if (frente == null) final = null; // se quedó vacía
        return valor;
    }
}
// @fin
