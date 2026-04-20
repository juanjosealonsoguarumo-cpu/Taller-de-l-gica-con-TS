interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
}

class UsuarioService {
  private usuarios: Usuario[] = [];

  crear(usuario: Usuario): void {
    this.usuarios.push({ ...usuario });
  }

  desactivar(id: number): boolean {
    const usuario = this.usuarios.find(u => u.id === id);
    if (usuario) {
      usuario.activo = false;
      return true;
    }
    return false;
  }

  listarActivos(): Usuario[] {
    return this.usuarios.filter(u => u.activo);
  }
}
const service = new UsuarioService();
service.crear({ id: 1, nombre: "Juan", correo: "juan@example.com", activo: true });
service.crear({ id: 2, nombre: "Ana", correo: "ana@example.com", activo: true });
service.crear({ id: 3, nombre: "Luis", correo: "luis@example.com", activo: true });

service.desactivar(2);
console.log(service.listarActivos());