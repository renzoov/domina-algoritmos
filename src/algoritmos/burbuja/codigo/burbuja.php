<?php

// @mostrar
function ordenar(array &$lista): void
{
    for ($fin = count($lista) - 1; $fin > 0; $fin--) {
        $cambios = false;
        for ($i = 0; $i < $fin; $i++) {
            if ($lista[$i] > $lista[$i + 1]) {
                [$lista[$i], $lista[$i + 1]] = [$lista[$i + 1], $lista[$i]];
                $cambios = true;
            }
        }
        if (!$cambios) return; // una pasada limpia: ya está
    }
}
// @fin

$lista = [5, 2, 4, 1, 3];
ordenar($lista);
echo implode(' ', $lista), "\n";
