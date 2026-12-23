// @mostrar
struct Persona {
    nombre: &'static str,
    ciudad: &'static str,
    edad: u32,
}

fn ordenar(gente: &mut [Persona]) {
    // then_with solo mira la edad si las ciudades empatan
    gente.sort_by(|a, b| a.ciudad.cmp(b.ciudad).then_with(|| b.edad.cmp(&a.edad)));
}
// @fin

fn main() {
    let mut gente = [
        Persona { nombre: "Eva", ciudad: "Lima", edad: 30 },
        Persona { nombre: "Leo", ciudad: "Cusco", edad: 25 },
        Persona { nombre: "Ana", ciudad: "Lima", edad: 41 },
        Persona { nombre: "Sol", ciudad: "Cusco", edad: 38 },
    ];
    ordenar(&mut gente);
    let nombres: Vec<&str> = gente.iter().map(|p| p.nombre).collect();
    println!("{}", nombres.join(" "));
}
