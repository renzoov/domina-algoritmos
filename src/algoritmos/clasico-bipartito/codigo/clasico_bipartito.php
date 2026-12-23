<?php

// @mostrar
function equipos(array $red): array
{
    $lado = array_fill(0, count($red), -1);
    foreach (array_keys($red) as $inicio) { // por si hay varios trozos
        if ($lado[$inicio] !== -1) continue;
        $lado[$inicio] = 0;
        $cola = [$inicio];
        for ($i = 0; $i < count($cola); $i++) {
            $x = $cola[$i];
            foreach ($red[$x] as $v) {
                if ($lado[$v] === -1) {
                    $lado[$v] = 1 - $lado[$x]; // el equipo contrario
                    $cola[] = $v;
                } elseif ($lado[$v] === $lado[$x]) {
                    return []; // dos vecinos en el mismo equipo
                }
            }
        }
    }
    return $lado;
}
// @fin

$g = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]];
echo implode(' ', equipos($g)), "\n";
