"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Producto {
    id;
    nombre;
    precio;
    stock;
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }
}
class Inventario {
    productos = [];
    agregarProducto(producto) {
        this.productos.push(producto);
    }
    buscarPorNombre(nombre) {
        return this.productos.find(p => p.nombre.toLowerCase().includes(nombre.toLowerCase()));
    }
    listarTodos() {
        return [...this.productos];
    }
    calcularValorTotal() {
        return this.productos.reduce((total, p) => total + (p.precio * p.stock), 0);
    }
}
const inventario = new Inventario();
inventario.agregarProducto(new Producto(1, "Laptop", 1200, 5));
inventario.agregarProducto(new Producto(2, "Mouse", 25, 20));
console.log(inventario.buscarPorNombre("laptop"));
console.log("Valor total:", inventario.calcularValorTotal());
