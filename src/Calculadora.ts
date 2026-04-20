class Calculadora {
  sumar(a: number, b: number): number {
    return a + b;
  }

  restar(a: number, b: number): number {
    return a - b;
  }

  multiplicar(a: number, b: number): number {
    return a * b;
  }

  dividir(a: number, b: number): number {
    if (b == 0) {
      throw new Error("No se puede dividir entre cero");
    }
    return a / b;
  }

  calcular(operacion: string, a: number, b: number): number {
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