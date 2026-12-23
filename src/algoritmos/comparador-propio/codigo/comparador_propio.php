<?php

// @mostrar
$numeros = [10, 9, 1, 25];
usort($numeros, fn($a, $b) => $b <=> $a); // <=> da −1, 0 o 1

$palabras = ['pera', 'uva', 'sandia', 'melon'];
usort($palabras, fn($a, $b) => strlen($a) <=> strlen($b));
// @fin

echo implode(' ', $numeros), "\n", implode(' ', $palabras), "\n";
