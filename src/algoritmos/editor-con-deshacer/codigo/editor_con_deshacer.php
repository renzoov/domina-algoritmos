<?php

// @mostrar
class Editor
{
    public string $texto = '';
    private array $anteriores = [];
    private array $siguientes = [];

    public function escribir(string $algo): void
    {
        $this->anteriores[] = $this->texto;
        $this->siguientes = [];
        $this->texto .= $algo;
    }

    public function deshacer(): void
    {
        if ($this->anteriores === []) return;
        $this->siguientes[] = $this->texto;
        $this->texto = array_pop($this->anteriores);
    }

    public function rehacer(): void
    {
        if ($this->siguientes === []) return;
        $this->anteriores[] = $this->texto;
        $this->texto = array_pop($this->siguientes);
    }
}
// @fin

$editor = new Editor();
$editor->escribir('sol');
$editor->escribir(' y mar');
$editor->deshacer();
echo $editor->texto, "\n";
$editor->rehacer();
echo $editor->texto, "\n";
$editor->deshacer();
$editor->escribir(' y luz');
$editor->rehacer();
echo $editor->texto, "\n";
