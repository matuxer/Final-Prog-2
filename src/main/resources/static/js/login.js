$(document).ready(function () {});

const iniciarSesion = async () => {
  let datos = {}

  datos.email = document.getElementById("exampleInputEmail").value
  datos.password = document.getElementById("exampleInputPassword").value

  const request = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(datos)
  })

  const respuesta = await request.text();
  if (respuesta === "Ok") {
    window.location.href = "usuarios.html";
  } else {
    alert("Credenciales inválidas");
  }
}
