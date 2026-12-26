<?php

// @mostrar
function resuelve(string $texto): string
{
    $datos = preg_split('/\s+/', trim($texto)); // todo de golpe, sin mirar las líneas
    $sale = [];
    $p = 1;
    for ($casos = (int) $datos[0]; $casos > 0; $casos--) {
        $n = (int) $datos[$p++];
        $xs = array_map('intval', array_slice($datos, $p, $n));
        $p += $n;
        $sale[] = max($xs) - min($xs);
    }
    return implode("\n", $sale); // se escribe una sola vez
}
// @fin

// En el concurso: echo resuelve(stream_get_contents(STDIN));
echo resuelve("2\n3\n4 9 2\n5\n1 1 1 5 1\n"), "\n";
