int[] xs = [45, 13, 12, 16, 9, 5];
Console.WriteLine(string.Join(" ", Huffman(xs)));

// @mostrar
static string[] Huffman(int[] veces)
{
    var codigos = new string[veces.Length];
    var grupos = new PriorityQueue<int[], int>(); // las letras de cada grupo, y sus veces
    for (int i = 0; i < veces.Length; i++)
    {
        codigos[i] = "";
        grupos.Enqueue([i], veces[i]); // cada letra, un grupo
    }
    while (grupos.Count > 1)
    {
        grupos.TryDequeue(out var izq, out int n1); // los dos más pequeños
        grupos.TryDequeue(out var der, out int n2);
        foreach (int i in izq!) codigos[i] = "0" + codigos[i];
        foreach (int i in der!) codigos[i] = "1" + codigos[i];
        grupos.Enqueue([.. izq, .. der], n1 + n2);
    }
    return codigos;
}
// @fin
