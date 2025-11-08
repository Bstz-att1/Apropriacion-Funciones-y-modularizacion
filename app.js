// Importar funciones desde los módulos
import {
    calcularPromedio,
    saludoPersonalizado,
    contarHasta,
    calcularSubtotal,
    calcularIVA,
    calcularTotal,
    mostrarResultado,
} from "./modulos/index.js";

// Ejemplo de saludo personalizado
console.log(saludoPersonalizado("Dario"));

// Ejemplo de cálculo de promedio
const promedio = calcularPromedio(4, 5, 3);
console.log("Promedio:", promedio);

// Ejemplo de contar hasta un número
contarHasta(9);

// Ejemplo de cálculo de compra
const cantidad = 5;
const precio = 10000; // precio por unidad

const subtotal = calcularSubtotal(cantidad, precio);
const iva = calcularIVA(subtotal);
const total = calcularTotal(subtotal, iva);

console.log("Subtotal:", subtotal);
console.log("IVA (19%):", iva);
console.log("Total a pagar:", total);

// Ejemplo de verificación de número primo
mostrarResultado(7); // Primo
mostrarResultado(10); // No primo
mostrarResultado(17); // Primo
