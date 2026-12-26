var c = new CacheLRU<string, int>(2);
c.Guarda("a", 1);
c.Guarda("b", 2);
c.Lee("a", out _);
c.Guarda("c", 3);
Console.WriteLine(string.Join(" ", new[] { "a", "b", "c" }.Select(k => c.Lee(k, out int v) ? $"{v}" : "no")));

// @mostrar
class CacheLRU<K, V>(int cabe) where K : notnull
{
    readonly LinkedList<(K Llave, V Valor)> orden = new(); // del más antiguo al más reciente
    readonly Dictionary<K, LinkedListNode<(K Llave, V Valor)>> nodos = [];

    public bool Lee(K llave, out V? valor)
    {
        valor = default;
        if (!nodos.TryGetValue(llave, out var n)) return false;
        orden.Remove(n); // con el nodo en la mano, es inmediato
        orden.AddLast(n);
        valor = n.Value.Valor;
        return true;
    }

    public void Guarda(K llave, V valor)
    {
        if (nodos.TryGetValue(llave, out var n)) orden.Remove(n);
        nodos[llave] = orden.AddLast((llave, valor));
        if (nodos.Count <= cabe) return;
        nodos.Remove(orden.First!.Value.Llave); // fuera el más antiguo
        orden.RemoveFirst();
    }
}
// @fin
