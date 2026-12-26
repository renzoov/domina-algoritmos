<?php

// @mostrar
function rectangulo(array $barras): int
{
    $pila = []; // posiciones, de más baja a más alta
    $mejor = 0;
    for ($i = 0; $i <= count($barras); $i++) {
        $h = $barras[$i] ?? 0; // el 0 final las saca a todas
        while ($pila && $barras[end($pila)] >= $h) {
            $alto = $barras[array_pop($pila)]; // esta ya no puede seguir a la derecha
            $izq = $pila ? end($pila) + 1 : 0; // justo detrás de la más baja anterior
            $mejor = max($mejor, $alto * ($i - $izq));
        }
        $pila[] = $i;
    }
    return $mejor;
}
// @fin

echo rectangulo([2, 4, 5, 3, 1, 4]), "\n";
