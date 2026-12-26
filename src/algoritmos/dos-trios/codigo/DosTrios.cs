foreach (var t in Trios([2, -1, 0, 1, -1, 2, -3])) Console.WriteLine(string.Join(" ", t));

// @mostrar
static List<int[]> Trios(int[] xs)
{
    Array.Sort(xs);
    var sale = new List<int[]>();
    for (int f = 0; f < xs.Length - 2; f++) // el primero, fijo
    {
        if (f > 0 && xs[f] == xs[f - 1]) continue; // ya se probó con este valor
        int i = f + 1, j = xs.Length - 1;
        while (i < j)
        {
            int suma = xs[f] + xs[i] + xs[j];
            if (suma < 0) i++;
            else if (suma > 0) j--;
            else
            {
                sale.Add([xs[f], xs[i], xs[j]]);
                do i++; while (i < j && xs[i] == xs[i - 1]); // salta los iguales
                j--;
            }
        }
    }
    return sale;
}
// @fin
