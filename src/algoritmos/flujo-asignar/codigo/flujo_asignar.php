<?php

// @mostrar
function asigna(array $costo): array
{
    $n = count($costo);
    $dueno = array_fill(0, $n, -1);
    for ($nueva = 0; $nueva < $n; $nueva++) { // llega una persona
        $sube = $costo[$nueva]; // lo que sube el total si se ocupa cada tarea
        $viene = array_fill(0, $n, -1);
        do { // Bellman-Ford
            $cambia = false;
            foreach ($dueno as $t => $p) {
                if ($p === -1) continue;
                for ($u = 0; $u < $n; $u++) { // ¿y si $p deja la $t y pasa a la $u?
                    $total = $sube[$t] - $costo[$p][$t] + $costo[$p][$u];
                    if ($total < $sube[$u]) [$sube[$u], $viene[$u], $cambia] = [$total, $t, true];
                }
            }
        } while ($cambia);
        $t = -1; // la tarea libre que menos sube
        for ($u = 0; $u < $n; $u++) if ($dueno[$u] === -1 && ($t < 0 || $sube[$u] < $sube[$t])) $t = $u;
        for (; $viene[$t] !== -1; $t = $viene[$t]) $dueno[$t] = $dueno[$viene[$t]]; // se hacen los cambios
        $dueno[$t] = $nueva;
    }
    return $dueno;
}
// @fin

$g = [[1, 2, 6], [2, 6, 7], [5, 4, 6]];
echo implode(' ', asigna($g)), "\n";
