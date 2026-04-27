const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e) {
    e.preventDefault();
    validarFormulario();
});

function validarFormulario() {
    // Captura de valores
    const apellido = document.getElementById("apellido").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const fechaNac = document.getElementById("fechaNacimiento").value;
    const pass = document.getElementById("password").value;
    const confirmPass = document.getElementById("confirmPassword").value;
    const mensaje = document.getElementById("mensaje");

    let errores = [];

    // 1. Validar campos obligatorios
    if (!apellido || !nombre || !email || !fechaNac || !pass || !confirmPass) {
        errores.push("Todos los campos son obligatorios.");
    }

    // 2. Nombre y Apellido (solo letras y > 3 caracteres)
    const regexLetras = /^[a-zA-ZÁÉÍÓÚáéíóúñÑ ]+$/;
    if (nombre.length <= 3 || !regexLetras.test(nombre)) {
        errores.push("El nombre debe tener más de 3 letras (solo texto).");
    }
    if (apellido.length <= 3 || !regexLetras.test(apellido)) {
        errores.push("El apellido debe tener más de 3 letras (solo texto).");
    }

    // 3. Email institucional @ucasal
    if (!email.endsWith("@ucasal.edu.ar")) {
        errores.push("Debe usar un correo institucional (@ucasal.edu.ar).");
    }

    // 4. Fecha de Nacimiento (18 < edad < 40)
    if (fechaNac) {
        const hoy = new Date();
        const cumple = new Date(fechaNac);
        let edad = hoy.getFullYear() - cumple.getFullYear();
        const mes = hoy.getMonth() - cumple.getMonth();

        // Ajuste por si no ha cumplido años en el año actual
        if (mes < 0 || (mes === 0 && hoy.getDate() < cumple.getDate())) {
            edad--;
        }

        if (edad < 18 || edad >= 40) {
            errores.push("La edad debe ser mayor a 18 y menor a 40 años.");
        }
    }

    // 5. Contraseñas iguales
    if (pass !== confirmPass) {
        errores.push("Las contraseñas no coinciden.");
    }

    // Mostrar resultados
    if (errores.length > 0) {
        mensaje.innerHTML = errores.join("<br>");
        mensaje.className = "error";
    } else {
        mensaje.innerHTML = "¡Formulario enviado con éxito!";
        mensaje.className = "success";
        // Aquí podrías limpiar el formulario si quisieras: formulario.reset();
    }
}