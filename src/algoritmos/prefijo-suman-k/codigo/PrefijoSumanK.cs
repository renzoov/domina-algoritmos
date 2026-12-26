Console.WriteLine(Cuantos([2, 3, -1, 4, 1, -2], 4));

// @mostrar
static int Cuantos(int[] xs, int k)
{
    var vistos = new Dictionary<int, int> { [0] = 1 }; // antes de empezar, la suma es 0
    int suma = 0, total = 0;
    foreach (int x in xs)
    {
        suma += x;
        total += vistos.GetValueOrDefault(suma - k); // comienzos que dejan justo k
        vistos[suma] = vistos.GetValueOrDefault(suma) + 1;
    }
    return total;
}
// @fin
