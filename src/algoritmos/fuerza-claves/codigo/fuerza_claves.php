<?php

// @mostrar
function claves(array $letras, int $largo): array
{
    $todas = [];
    for ($n = 0; $n < count($letras) ** $largo; $n++) { // una opción por número
        [$clave, $resto] = ['', $n];
        for ($i = 0; $i < $largo; $i++) {
            $clave = $letras[$resto % count($letras)] . $clave; // la última cifra
            $resto = intdiv($resto, count($letras)); // y se quita
        }
        $todas[] = $clave;
    }
    return $todas;
}
// @fin

$xs = ['a', 'b', 'c'];
echo implode(' ', claves($xs, 2)), "\n";
