$(document).ready(function () {});

const registrarUsuario = async () => {
  let datos = {};
  datos.nombre = document.getElementById("exampleFirstName").value;
  datos.apellido = document.getElementById("exampleLastName").value;
  datos.email = document.getElementById("exampleInputEmail").value;
  datos.telefono = document.getElementById("exampleInputTelefono").value;
  datos.password = document.getElementById("exampleInputPassword").value;

  let repetirPassword = document.getElementById("exampleRepeatPassword").value;
  if (datos.password !== repetirPassword) {
    alert("Las contraseñas no coinciden");
    return;
  }

  const request = await fetch("/api/usuarios", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  alert("Usuario Registrado con Éxito");

  window.location.href = "login.html";
};
