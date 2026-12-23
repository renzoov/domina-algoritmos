<?php

// @mostrar
function empareja(array $sabe, int $tareas): array
{
    $dueno = array_fill(0, $tareas, -1); // quién hace cada tarea
    $vistas = [];
    $coloca = function (int $persona) use (&$coloca, &$dueno, &$vistas, $sabe): bool {
        foreach ($sabe[$persona] as $t) {
            if (isset($vistas[$t])) continue;
            $vistas[$t] = true;
            if ($dueno[$t] === -1 || $coloca($dueno[$t])) { // libre, o quien la tiene puede cambiarse
                $dueno[$t] = $persona;
                return true;
            }
        }
        return false;
    };
    foreach (array_keys($sabe) as $persona) {
        $vistas = [];
        $coloca($persona);
    }
    return $dueno;
}
// @fin

$g = [[0, 1], [0], [1, 2, 3], [2]];
echo implode(' ', empareja($g, 4)), "\n";
