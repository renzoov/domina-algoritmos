<?php

// @mostrar
function unCambio(string $a, string $b): bool
{
    if (strlen($a) > strlen($b)) [$a, $b] = [$b, $a]; // $a es la corta, o miden igual
    if (strlen($b) - strlen($a) > 1) return false;
    for ($i = 0; $i < strlen($a); $i++) {
        if ($a[$i] === $b[$i]) continue;
        if (strlen($a) === strlen($b)) return substr($a, $i + 1) === substr($b, $i + 1); // se cambia la letra
        return substr($a, $i) === substr($b, $i + 1); // sobra una en la larga
    }
    return true; // iguales, o sobra la última
}
// @fin

foreach ([['casa', 'caza'], ['sol', 'sola'], ['gato', 'pata'], ['luz', 'luz']] as [$a, $b]) {
    echo unCambio($a, $b) ? 'si' : 'no', "\n";
}
