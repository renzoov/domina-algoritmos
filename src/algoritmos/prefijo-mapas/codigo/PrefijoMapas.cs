Console.WriteLine(Equilibrado([1, 0, 1, 1, 1, 0, 0]));

// @mostrar
static int Equilibrado(int[] bits)
{
    var primera = new Dictionary<int, int> { [0] = -1 }; // el balance 0 está antes de empezar
    int balance = 0, mejor = 0;
    for (int i = 0; i < bits.Length; i++)
    {
        balance += bits[i] == 1 ? 1 : -1; // uno suma, cero resta
        if (!primera.TryAdd(balance, i)) // solo la primera vez: así sale más largo
            mejor = Math.Max(mejor, i - primera[balance]);
    }
    return mejor;
}
// @fin
