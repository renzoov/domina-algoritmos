<?php

// @mostrar
function unicos(array &$xs): int
{
    $escribe = 0; // hasta aquí, la lista ya está limpia
    for ($lee = 0; $lee < count($xs); $lee++) { // este mira todos
        if ($escribe === 0 || $xs[$lee] !== $xs[$escribe - 1]) {
            $xs[$escribe++] = $xs[$lee]; // nuevo: se queda
        }
    }
    return $escribe; // cuántos valen
}
// @fin

$xs = [1, 1, 2, 2, 2, 5];
$n = unicos($xs);
echo $n, "\n", implode(' ', array_slice($xs, 0, $n)), "\n";
