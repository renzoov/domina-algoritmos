<?php

// @mostrar
function esPalindromo(string $frase): bool
{
    $i = 0;
    $j = strlen($frase) - 1;
    while ($i < $j) {
        if (!ctype_alnum($frase[$i])) $i++; // un espacio o un signo: se salta
        elseif (!ctype_alnum($frase[$j])) $j--;
        elseif (strtolower($frase[$i]) !== strtolower($frase[$j])) return false; // sin distinguir mayúsculas
        else { $i++; $j--; } // iguales: los dos se acercan
    }
    return true;
}
// @fin

echo esPalindromo('Anita, lava la tina') ? 'si' : 'no', "\n";
echo esPalindromo('Casa roja') ? 'si' : 'no', "\n";
