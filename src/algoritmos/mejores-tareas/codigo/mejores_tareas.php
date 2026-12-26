<?php

// @mostrar
function turnos(string $tareas, int $descanso): int
{
    $veces = count_chars($tareas, 1);
    $mas = max($veces);
    $empatadas = count(array_keys($veces, $mas)); // cuántas se repiten tanto como la que más
    $marco = ($mas - 1) * ($descanso + 1) + $empatadas; // bloques enteros, y el último
    return max($marco, strlen($tareas)); // si sobran tareas, no hay pausas
}
// @fin

echo turnos('AAABBC', 2), ' ', turnos('AAABBBCDE', 2), "\n";
