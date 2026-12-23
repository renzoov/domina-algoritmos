<?php

// @mostrar
function comparar(string $a, string $b): int
{
    $corto = min(strlen($a), strlen($b));
    for ($i = 0; $i < $corto; $i++) {
        if ($a[$i] !== $b[$i]) return ord($a[$i]) < ord($b[$i]) ? -1 : 1;
    }
    if (strlen($a) === strlen($b)) return 0;
    return strlen($a) < strlen($b) ? -1 : 1;
}
// @fin

echo comparar('casa', 'casco'), ' ', comparar('soldado', 'sol'), ' ', comparar('luz', 'luz'), ' ', comparar('10', '9'), "\n";
