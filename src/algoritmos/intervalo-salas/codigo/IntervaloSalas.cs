Console.WriteLine(Salas([(9, 12), (9, 10), (10, 11), (11, 13), (11, 12)]));

// @mostrar
static int Salas((int Desde, int Hasta)[] reuniones)
{
    var empiezan = reuniones.Select(r => r.Desde).Order();
    var acaban = reuniones.Select(r => r.Hasta).Order().ToArray(); // cada lista por su lado
    int hacenFalta = 0, libre = 0;
    foreach (int hora in empiezan)
    {
        if (hora >= acaban[libre]) libre++; // una ya ha acabado: se usa su sala
        else hacenFalta++; // todas ocupadas: una más
    }
    return hacenFalta;
}
// @fin
