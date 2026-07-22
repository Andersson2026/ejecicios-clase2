//Registro de Asistencia a Eventos
interface Asistente {
  nombre: string;
  carrera: string;
  email?: string;
  asiento?: number;
}

let asistente1: Asistente = {
  nombre: "Alice",
  carrera: "Ingeniería",
  email: "alice@example.com",
  asiento: 10
};

console.log(asistente1);

//propiredades opcionales
let asistente2: Asistente = {
  nombre: "Bob",
  carrera: "Matemáticas"
};
console.log(asistente2);

//condicionales
let asistencia2: boolean = true;
if (asistencia2) {
  console.log("El asistente está presente.");
} else {
  console.log("El asistente no está presente.");
}
