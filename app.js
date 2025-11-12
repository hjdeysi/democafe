// ======================================================
// VALIDACIÓN DE FORMULARIO DE RESERVAS
// ======================================================

// 1️⃣ Se obtiene el formulario desde el HTML usando su ID
//    - document.getElementById('contactForm') busca el elemento con ese id
//    - El resultado se guarda en la variable "formulario"
const formulario = document.getElementById('contactForm');

// 2️⃣ Se agrega un "escuchador de eventos" (event listener)
//    - Detecta cuando el usuario hace clic en el botón de enviar (<button type="submit">)
//    - La función dentro del addEventListener se ejecutará cuando ocurra ese evento
formulario.addEventListener('submit', function(event) {

  // 3️⃣ Evita que el formulario se envíe de forma automática (y recargue la página)
  //    - Esto permite manejar la validación con JavaScript antes de enviar
  event.preventDefault(); 

  // 4️⃣ Se obtienen los valores de los campos del formulario
  //    - .value obtiene el texto ingresado
  //    - .trim() elimina espacios innecesarios al inicio o final
  const nombre = document.getElementById('nombre').value.trim();
  const pais = document.getElementById('pais').value;

  // ======================================================
  // VALIDACIÓN DE CAMPOS
  // ======================================================

  // 5️⃣ Valida que el nombre no esté vacío
  if (nombre === '') {
    alert('Por favor, ingrese su nombre completo.'); // Muestra mensaje emergente
    return; // Detiene la ejecución del código (no continúa)
  }

  // 6️⃣ Valida que el nombre tenga al menos 3 caracteres
  if (nombre.length < 3) {
    alert('El nombre debe tener al menos 3 caracteres.');
    return;
  }

  // 7️⃣ Valida que el usuario seleccione un país
  if (pais === '') {
    alert('Por favor, seleccione un país.');
    return;
  }

  // ======================================================
  // SI TODO ESTÁ CORRECTO
  // ======================================================

  // 8️⃣ Muestra un mensaje de éxito en pantalla
  alert('Reserva enviada correctamente. ¡Gracias por elegir Café Aroma!');

  // 9️⃣ Limpia todos los campos del formulario
  //     - .reset() borra el contenido de todos los inputs y selects
  formulario.reset();

  // 🔟 Muestra los datos en la consola (solo con fines educativos)
  //     - En una aplicación real, aquí se enviaría la información a un servidor
  console.log('Datos del formulario:', {
    nombre: nombre,
    pais: pais
  });
});

// ======================================================
// SCROLL SUAVE PARA ENLACES DEL MENÚ
// ======================================================

// 1️⃣ Se seleccionan todos los enlaces del menú horizontal
//    - querySelectorAll busca todos los <a> dentro de .Menu-Horizontal
//    - [href^="#"] significa "cuyos enlaces comienzan con #"
//      (es decir, los que apuntan a secciones dentro de la misma página)
const enlaces = document.querySelectorAll('.Menu-Horizontal a[href^="#"]');

// 2️⃣ Se recorre la lista de enlaces con un bucle forEach
enlaces.forEach(enlace => {

  // 3️⃣ Se agrega un evento de clic a cada enlace
  enlace.addEventListener('click', function(e) {

    // 4️⃣ Evita que el clic haga un salto brusco
    //    - Previene el comportamiento por defecto del enlace
    e.preventDefault();

    // 5️⃣ Obtiene el destino del enlace (ejemplo: "#contactanos")
    const destino = this.getAttribute('href');

    // 6️⃣ Si el destino existe en el documento, realiza el desplazamiento
    if (destino && document.querySelector(destino)) {

      // 7️⃣ scrollIntoView() hace un desplazamiento suave hasta el destino
      //     - behavior: 'smooth' → transición animada
      document.querySelector(destino).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
