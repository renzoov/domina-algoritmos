<?php

// @mostrar
function ordenar(array $gente): array
{
    // Dos arreglos se comparan valor a valor, en orden
    usort($gente, fn($a, $b) => [$a['ciudad'], $b['edad']] <=> [$b['ciudad'], $a['edad']]);
    return $gente;
}
// @fin

$gente = [
    ['nombre' => 'Eva', 'ciudad' => 'Lima', 'edad' => 30],
    ['nombre' => 'Leo', 'ciudad' => 'Cusco', 'edad' => 25],
    ['nombre' => 'Ana', 'ciudad' => 'Lima', 'edad' => 41],
    ['nombre' => 'Sol', 'ciudad' => 'Cusco', 'edad' => 38],
];
echo implode(' ', array_column(ordenar($gente), 'nombre')), "\n";
