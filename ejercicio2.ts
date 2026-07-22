interface Producto {
  nombre: string;
  precio: number;
  descuento?: number;
}

const productos: Producto[] = [
  { nombre: "Mouse inalámbrico", precio: 25 },
  { nombre: "Teclado mecánico", precio: 80, descuento: 0.15 },
  { nombre: "Monitor 24", precio: 200, descuento: 0.10 },
  { nombre: "Audífonos Bluetooth", precio: 60, descuento: 0.25 },
  { nombre: "Webcam HD", precio: 45 },
];

productos.forEach((producto) => {
  const { nombre, precio, descuento } = producto;

  const precioFinal = descuento
    ? precio - precio * descuento
    : precio;

  console.log(
    `${nombre}: $${precio} ${
      descuento ? `(-${descuento * 100}%)` : ""
    } → Total: $${precioFinal.toFixed(2)}`
  );
});

