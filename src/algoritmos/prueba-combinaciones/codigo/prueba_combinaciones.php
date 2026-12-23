<?php

// @mostrar
function equipos(int $n, int $k): array
{
    $hallados = [];
    probar($n, $k, 1, '', $hallados);
    return $hallados;
}

function probar(int $n, int $faltan, int $desde, string $equipo, array &$hallados): void
{
    if ($faltan === 0) {
        $hallados[] = $equipo;
        return;
    }
    for ($x = $desde; $x <= $n - $faltan + 1; $x++) { // deja sitio para los que faltan
        probar($n, $faltan - 1, $x + 1, $equipo . $x, $hallados); // solo mayores que $x
    }
}
// @fin

echo implode(' ', equipos(4, 2)), "\n";
