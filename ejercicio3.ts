// Función flecha
const calcularPrecio = (precioBase: number, tipo: string, codigo?: string) => {
   let total = tipo === "VIP" ? precioBase + 20 : precioBase;
  total = codigo === "ESTUDIANTE" ? total * 0.5 : total;
  return total;
};

console.log(calcularPrecio(30, " DESCUENTOS"));               // 50
console.log(calcularPrecio(30, "VIP"));                   // 20

