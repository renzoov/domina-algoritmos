<?php

// @mostrar
class Nodo
{
    public array $hijos = [];
    public bool $fin = false;
}

class Trie
{
    private Nodo $raiz;

    public function __construct(array $palabras)
    {
        $this->raiz = new Nodo();
        foreach ($palabras as $palabra) {
            $n = $this->raiz;
            foreach (str_split($palabra) as $letra) {
                $n = $n->hijos[$letra] ??= new Nodo();
            }
            $n->fin = true;
        }
    }

    public function completar(string $prefijo, int $limite): array
    {
        $n = $this->raiz;
        foreach (str_split($prefijo) as $letra) { // 1. bajar hasta el prefijo
            $n = $n->hijos[$letra] ?? null;
            if ($n === null) return [];
        }
        $sale = [];
        $this->recorre($n, $prefijo, $limite, $sale); // 2. recorrer lo que cuelga
        return $sale;
    }

    private function recorre(Nodo $n, string $palabra, int $limite, array &$sale): void
    {
        if (count($sale) === $limite) return;
        if ($n->fin) $sale[] = $palabra;
        ksort($n->hijos);
        foreach ($n->hijos as $letra => $h) $this->recorre($h, $palabra . $letra, $limite, $sale);
    }
}
// @fin

$t = new Trie(['sol', 'caso', 'cama', 'casa']);
echo implode(' ', $t->completar('ca', 2)), "\n";
