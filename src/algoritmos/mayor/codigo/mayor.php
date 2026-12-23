<?php

// @mostrar
function mayor(array $lista): int
{
    $candidato = $lista[0];
    foreach ($lista as $numero) {
        if ($numero > $candidato) {
            $candidato = $numero;
        }
    }
    return $candidato;
}
// @fin

// Cada línea de la entrada trae una lista
while (($linea = fgets(STDIN)) !== false) {
    if (trim($linea) !== '') echo mayor(array_map('intval', preg_split('/\s+/', trim($linea)))), "\n";
}
