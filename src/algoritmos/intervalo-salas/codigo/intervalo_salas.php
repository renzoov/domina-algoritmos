<?php

// @mostrar
function salas(array $reuniones): int
{
    $empiezan = array_column($reuniones, 0);
    $acaban = array_column($reuniones, 1);
    sort($empiezan);
    sort($acaban); // cada lista por su lado
    $hacenFalta = $libre = 0;
    foreach ($empiezan as $hora) {
        if ($hora >= $acaban[$libre]) $libre++; // una ya ha acabado: se usa su sala
        else $hacenFalta++; // todas ocupadas: una más
    }
    return $hacenFalta;
}
// @fin

echo salas([[9, 12], [9, 10], [10, 11], [11, 13], [11, 12]]), "\n";
