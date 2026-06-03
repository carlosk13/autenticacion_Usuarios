var usuarios = [
  { usuario: "admin1",    contrasena: "Admin123!",   tipo: "administrador", nombre: "Carlos Mendoza" },
  { usuario: "vendedor1", contrasena: "Vendedor1@",  tipo: "vendedor",      nombre: "Laura Pérez"    },
  { usuario: "cliente1",  contrasena: "Cliente1#",   tipo: "cliente",       nombre: "José García"    }
];

function validarContrasena(pass) {
  if (pass.length < 8)                   return false;
  if (!/^[A-Z]/.test(pass))              return false;
  if (!/[a-z]/.test(pass))               return false;
  if (!/[0-9]/.test(pass))               return false;
  if (!/[!@#$%^&*()\-_=+]/.test(pass))   return false;
  return true;
}

function crearSesion(datos) {
  document.cookie = "sesion=" + encodeURIComponent(JSON.stringify(datos)) + "; path=/";
}

function obtenerSesion() {
  var partes = document.cookie.split(";");
  for (var i = 0; i < partes.length; i++) {
    var par = partes[i].trim();
    if (par.indexOf("sesion=") === 0) {
      try {
        return JSON.parse(decodeURIComponent(par.slice(7)));
      } catch (e) {
        return null;
      }
    }
  }
  return null;
}

function cerrarSesion() {
  document.cookie = "sesion=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  window.location.href = "index.html";
}
