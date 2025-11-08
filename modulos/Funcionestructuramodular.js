// Función para calcular el subtotal (cantidad × precio)
export function calcularSubtotal(cantidad, precio) {
    return cantidad * precio;
}

// Función para calcular el IVA (19% del subtotal)
export function calcularIVA(subtotal) {
    return subtotal * 0.19;
}

// Función para calcular el total a pagar (subtotal + IVA)
export function calcularTotal(subtotal, iva) {
    return subtotal + iva;
}
