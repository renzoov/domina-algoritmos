var l = new Limitador(3, 1);
Console.WriteLine(string.Join(" ", new[] { 0, 0, 0, 0, 1, 1, 5 }.Select(t => l.DejaPasar("ana", t) ? "si" : "no")));

// @mostrar
class Limitador(double caben, double porSegundo)
{
    readonly Dictionary<string, (double Fichas, double Antes)> cubos = [];

    public bool DejaPasar(string quien, double ahora)
    {
        var (fichas, antes) = cubos.GetValueOrDefault(quien, (caben, ahora));
        fichas = Math.Min(caben, fichas + (ahora - antes) * porSegundo); // las que han caído desde entonces
        bool pasa = fichas >= 1;
        cubos[quien] = (pasa ? fichas - 1 : fichas, ahora); // pasar gasta una
        return pasa;
    }
}
// @fin
