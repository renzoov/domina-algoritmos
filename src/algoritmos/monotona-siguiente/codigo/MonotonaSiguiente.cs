Console.WriteLine(string.Join(" ", SiguienteMayor([2, 1, 5, 3, 4])));

// @mostrar
static int[] SiguienteMayor(int[] xs)
{
    var sale = new int[xs.Length];
    Array.Fill(sale, -1); // -1: no hay ninguno
    var esperan = new Stack<int>(); // posiciones que aún no lo han encontrado
    for (int i = 0; i < xs.Length; i++)
    {
        while (esperan.Count > 0 && xs[esperan.Peek()] < xs[i])
            sale[esperan.Pop()] = xs[i]; // es la respuesta que esperaba
        esperan.Push(i);
    }
    return sale;
}
// @fin
