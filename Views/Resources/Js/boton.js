document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnLogin");
  const userInput = document.getElementById("usuario");
  const passInput = document.getElementById("contrasena");
  const errorUser = document.getElementById("errorUsuario");
  const errorPass = document.getElementById("errorPass");

  function validarPassword(pass) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return regex.test(pass);
  }

  userInput.addEventListener("keypress", (e) => {
    const char = String.fromCharCode(e.keyCode);

    if (!/^[a-zA-Z]$/.test(char)) {
      e.preventDefault(); 
      errorUser.textContent = "Solo se permiten letras en el usuario.";
    } else {
      errorUser.textContent = "";
    }
  });

  btn.addEventListener("click", function (event) {
    event.preventDefault();
    let valido = true;

    const usuario = userInput.value.trim();
    const pass = passInput.value.trim();


    if (usuario === "") {
      errorUser.textContent = "El campo usuario es obligatorio.";
      valido = false;
    } else {
      errorUser.textContent = "";
    }


    if (!validarPassword(pass)) {
      errorPass.textContent =
        "La contraseña debe tener mayúscula, minúscula, número, caracter especial y mínimo 8 caracteres.";
      valido = false;
    } else {
      errorPass.textContent = "";
    }


    if (valido) {
      window.location.href = "inicio.html";
    }
  });
});
