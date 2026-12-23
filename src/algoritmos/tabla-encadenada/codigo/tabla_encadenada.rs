// @mostrar
struct Tabla {
    listas: Vec<Vec<(usize, String)>>,
}

impl Tabla {
    fn nueva(casillas: usize) -> Self {
        Tabla { listas: vec![Vec::new(); casillas] }
    }

    fn lista_de(&mut self, llave: usize) -> &mut Vec<(usize, String)> {
        let c = llave % self.listas.len();
        &mut self.listas[c]
    }

    fn poner(&mut self, llave: usize, valor: &str) {
        let lista = self.lista_de(llave);
        match lista.iter_mut().find(|par| par.0 == llave) {
            Some(par) => par.1 = valor.to_string(), // ya estaba: cambia el valor
            None => lista.push((llave, valor.to_string())),
        }
    }

    fn buscar(&self, llave: usize) -> Option<&str> {
        let lista = &self.listas[llave % self.listas.len()];
        lista.iter().find(|par| par.0 == llave).map(|par| par.1.as_str())
    }

    fn borrar(&mut self, llave: usize) {
        self.lista_de(llave).retain(|par| par.0 != llave);
    }
}
// @fin

fn main() {
    let mut tabla = Tabla::nueva(5);
    tabla.poner(12, "sol");
    tabla.poner(22, "mar");
    tabla.poner(7, "luz");
    println!("{}", tabla.buscar(22).unwrap());
    tabla.borrar(22);
    println!("{}", tabla.buscar(7).unwrap());
    tabla.poner(7, "pez");
    println!("{}", tabla.buscar(7).unwrap());
}
