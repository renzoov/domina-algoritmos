Console.WriteLine(string.Join(" ", MasFrecuentes([5, 3, 5, 9, 3, 5, 7], 2)));

// @mostrar
static IEnumerable<int> MasFrecuentes(int[] xs, int k)
{
    var cubetas = new List<int>[xs.Length + 1]; // cubetas[v]: los que salen v veces
    foreach (var (x, v) in xs.CountBy(x => x)) (cubetas[v] ??= []).Add(x);
    return cubetas.Reverse().Where(c => c != null).SelectMany(c => c).Take(k); // de más veces a menos
}
// @fin
