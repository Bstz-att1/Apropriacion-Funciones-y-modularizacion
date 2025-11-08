// Calcula el promedio de tres notas y determina si el estudiante aprobó o reprobó
export function calcularPromedio(a, b, c) {
    const promedio = (a + b + c) / 3;
    if (isNaN(promedio) || a < 0 || b < 0 || c < 0 || a > 5 || b > 5 || c > 5) {
        console.log("Ingresa valores válidos (notas entre 0 y 5)");
        return promedio;
    }
    if (promedio >= 3.0 && promedio <= 5.0) {
        console.log("Aprobó");
    } else if (promedio >= 0 || promedio < 3.0) {
        console.log("Reprobó");
    }
    return promedio;
}
