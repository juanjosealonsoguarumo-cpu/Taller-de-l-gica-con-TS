"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Calculadora {
    sumar(a, b) {
        return a + b;
    }
    restar(a, b) {
        return a - b;
    }
    multiplicar(a, b) {
        return a * b;
    }
    dividir(a, b) {
        if (b == 0) {
            throw new Error("No se puede dividir entre cero");
        }
        return a / b;
    }
    calcular(operacion, a, b) {
        switch (operacion.toLowerCase()) {
            case "sumar":
            case "+":
                return this.sumar(a, b);
            case "restar":
            case "-":
                return this.restar(a, b);
            case "multiplicar":
            case "*":
                return this.multiplicar(a, b);
            case "dividir":
            case "/":
                return this.dividir(a, b);
            default:
                throw new Error(`Operación no válida: ${operacion}`);
        }
    }
}
const calc = new Calculadora();
console.log(calc.calcular("sumar", 5, 3));
console.log(calc.calcular("/", 10, 2));
console.log(calc.calcular("multiplicar", 4, 7));
console.log(calc.calcular("restar", 9, 5));
console.log(calc.calcular("dividir", 8, 0));
