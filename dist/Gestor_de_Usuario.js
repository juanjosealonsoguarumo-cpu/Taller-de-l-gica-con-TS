"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UsuarioService {
    usuarios = [];
    crear(usuario) {
        this.usuarios.push({ ...usuario });
    }
    desactivar(id) {
        const usuario = this.usuarios.find(u => u.id === id);
        if (usuario) {
            usuario.activo = false;
            return true;
        }
        return false;
    }
    listarActivos() {
        return this.usuarios.filter(u => u.activo);
    }
}
const service = new UsuarioService();
service.crear({ id: 1, nombre: "Juan", correo: "juan@example.com", activo: true });
service.crear({ id: 2, nombre: "Ana", correo: "ana@example.com", activo: true });
service.crear({ id: 3, nombre: "Luis", correo: "luis@example.com", activo: true });
service.desactivar(2);
console.log(service.listarActivos());
