// Call the dataTables jQuery plugin
$(document).ready(function () {
  cargarUsuarios();

  $("#usuarios").DataTable();
});

const cargarUsuarios = async () => {
  const rawResponse = await fetch("api/usuarios", {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  const content = await rawResponse.json();

  let listadoHTML = "";

  content.forEach((usuario) => {
    let botonEliminar = `
      <a href="#" onclick="eliminarUsuario(${usuario.id})" class="btn btn-danger btn-circle btn-sm">
        <i class="fas fa-trash"></i>
      </a>`;

    let usuarioHTML = `
      <tr>
        <td>${usuario.id}</td>
        <td>${usuario.nombre + " " + usuario.apellido}</td>
        <td>${usuario.email}</td>
        <td>${usuario.telefono}</td>
        <td>
          ${botonEliminar}
        </td>
      </tr>
    `;

    listadoHTML += usuarioHTML;
  });

  document.querySelector("#usuarios tbody").outerHTML = listadoHTML;
};

const eliminarUsuario = async (id) => {
  if (!confirm("¿Estás seguro de que deseas eliminar este usuario?")) {
    return;
  }

  const rawResponse = await fetch(`api/usuarios/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });

  location.reload();
};
