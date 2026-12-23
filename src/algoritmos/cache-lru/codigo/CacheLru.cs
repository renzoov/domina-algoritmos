var c = new CacheLRU(2);
c.Guarda(1, 10);
c.Guarda(2, 20);
Console.WriteLine(c.Lee(1));
c.Guarda(3, 30);
Console.WriteLine(c.Lee(2));
Console.WriteLine(c.Lee(3));

// @mostrar
class CacheLRU(int cabe)
{
    readonly Dictionary<int, LinkedListNode<(int Llave, int Valor)>> nodos = [];
    readonly LinkedList<(int Llave, int Valor)> orden = new(); // delante, lo más reciente

    public int Lee(int llave)
    {
        if (!nodos.TryGetValue(llave, out var n)) return -1;
        orden.Remove(n); // leer también es usar
        orden.AddFirst(n);
        return n.Value.Valor;
    }

    public void Guarda(int llave, int valor)
    {
        if (nodos.TryGetValue(llave, out var n)) orden.Remove(n);
        else if (nodos.Count == cabe)
        {
            nodos.Remove(orden.Last!.Value.Llave); // el último de la fila
            orden.RemoveLast();
        }
        nodos[llave] = orden.AddFirst((llave, valor));
    }
}
// @fin
