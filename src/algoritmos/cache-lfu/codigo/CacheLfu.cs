var c = new CacheLFU(2);
c.Guarda(1, 10);
c.Guarda(2, 20);
Console.WriteLine(c.Lee(1));
c.Guarda(3, 30);
Console.WriteLine(c.Lee(2));
Console.WriteLine(c.Lee(3));
c.Guarda(4, 40);
Console.WriteLine(c.Lee(1));

// @mostrar
class CacheLFU(int cabe)
{
    class Dato(int llave)
    {
        public int Llave = llave, Valor, Usos = 1;
    }

    readonly Dictionary<int, LinkedListNode<Dato>> nodos = [];
    readonly Dictionary<int, LinkedList<Dato>> grupo = []; // usos -> datos, por antigüedad
    int menos; // el menor número de usos

    void Mete(LinkedListNode<Dato> n)
    {
        grupo.TryAdd(n.Value.Usos, new());
        grupo[n.Value.Usos].AddLast(n);
    }

    void Usa(LinkedListNode<Dato> n) // pasa al grupo siguiente
    {
        var g = grupo[n.Value.Usos];
        g.Remove(n);
        if (g.Count == 0 && menos == n.Value.Usos) menos++;
        n.Value.Usos++;
        Mete(n);
    }

    public int Lee(int llave)
    {
        if (!nodos.TryGetValue(llave, out var n)) return -1;
        Usa(n);
        return n.Value.Valor;
    }

    public void Guarda(int llave, int valor)
    {
        if (nodos.TryGetValue(llave, out var n)) Usa(n);
        else
        {
            if (nodos.Count == cabe)
            {
                nodos.Remove(grupo[menos].First!.Value.Llave); // el más antiguo
                grupo[menos].RemoveFirst();
            }
            n = nodos[llave] = new(new Dato(llave));
            Mete(n);
            menos = 1;
        }
        n.Value.Valor = valor;
    }
}
// @fin
