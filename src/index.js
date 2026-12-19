import { Usuario } from "./models/Usuario.js";
import { Login } from "./models/Login.js";

const usuario1 = new Usuario("Jhonatan@correo.com" , "abc123")
const login1 = new Login(usuario1)

login1.iniciarSesion("Jhonatan@correo.com", "abc123")
login1.iniciarSesion("Jhonatan@correo.com", "123abc")
