int[] apuntes = [5, 5, 4, 3, 3];
Console.WriteLine($"{(Gana(apuntes, 0) ? "si" : "no")} {(Gana(apuntes, 4) ? "si" : "no")}");
Console.WriteLine(Definitivos(apuntes));

// @mostrar
static bool Gana(int[] apuntes, int candidato) => // cada uno vota solo a quien sabe tanto como él
    apuntes.Count(suyos => apuntes[candidato] >= suyos) > apuntes.Length / 2; // más de la mitad

static int Definitivos(int[] apuntes) => // los que ya tiene la mayoría
    apuntes.OrderDescending().ElementAt(apuntes.Length / 2);
// @fin
