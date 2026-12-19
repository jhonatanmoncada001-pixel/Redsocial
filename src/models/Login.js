export class Login {
    constructor(usuario){
        this.usuario = usuario
    }
    iniciarSesion(correo , contraseña){
        if(correo === this.usuario.correo && contraseña === this.usuario.contraseña){
            console.log("Login correcto")
        } else{
            console.log("Login fallido")
        }
    }
}