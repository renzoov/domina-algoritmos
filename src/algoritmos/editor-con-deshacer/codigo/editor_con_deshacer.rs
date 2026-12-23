// @mostrar
#[derive(Default)]
struct Editor {
    texto: String,
    anteriores: Vec<String>,
    siguientes: Vec<String>,
}

impl Editor {
    fn escribir(&mut self, algo: &str) {
        self.anteriores.push(self.texto.clone());
        self.siguientes.clear();
        self.texto.push_str(algo);
    }

    fn deshacer(&mut self) {
        if let Some(antes) = self.anteriores.pop() {
            // guarda «antes» en texto y devuelve lo que había
            self.siguientes.push(std::mem::replace(&mut self.texto, antes));
        }
    }

    fn rehacer(&mut self) {
        if let Some(despues) = self.siguientes.pop() {
            self.anteriores.push(std::mem::replace(&mut self.texto, despues));
        }
    }
}
// @fin

fn main() {
    let mut editor = Editor::default();
    editor.escribir("sol");
    editor.escribir(" y mar");
    editor.deshacer();
    println!("{}", editor.texto);
    editor.rehacer();
    println!("{}", editor.texto);
    editor.deshacer();
    editor.escribir(" y luz");
    editor.rehacer();
    println!("{}", editor.texto);
}
