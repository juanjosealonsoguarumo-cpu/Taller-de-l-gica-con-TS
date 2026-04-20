class Producto {
  constructor(
    public id: number,
    public nombre: string,
    public precio: number,
    public stock: number
  ) {}
}

class Inventario {
  private productos: Producto[] = [];

  agregarProducto(producto: Producto): void {
    this.productos.push(producto);
  }

  buscarPorNombre(nombre: string): Producto | undefined {
    return this.productos.find(p => 
      p.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
  }

  listarTodos(): Producto[] {
    return [...this.productos];
  }

  calcularValorTotal(): number {
    return this.productos.reduce((total, p) => total + (p.precio * p.stock), 0);
  }
}

const inventario = new Inventario();

inventario.agregarProducto(new Producto(1, "Laptop", 1200, 5));
inventario.agregarProducto(new Producto(2, "Mouse", 25, 20));

console.log(inventario.buscarPorNombre("laptop"));
console.log("Valor total:", inventario.calcularValorTotal());