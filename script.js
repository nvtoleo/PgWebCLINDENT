/*
 * Archivo: script.js
 * Descripción: Lógica de JavaScript para la Clínica Dental Sonrisa Perfecta.
 * Funcionalidades: Validación de formulario y simulación de envío de correo.
 */

// Espera a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. VALIDACIÓN DEL FORMULARIO DE CONTACTO ---

    // Selecciona el formulario
    const contactForm = document.getElementById('contactForm');
    
    // Instancia del Modal de Bootstrap
    const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            
            // Previene el envío por defecto
            event.preventDefault();
            event.stopPropagation();

            // Comprueba la validez del formulario usando Bootstrap
            if (!contactForm.checkValidity()) {
                // Si no es válido, muestra los mensajes de error
                contactForm.classList.add('was-validated');
            } else {
                // Si es válido, procede con la lógica de 'mailto' y modal
                contactForm.classList.add('was-validated'); // Muestra tildes verdes

                // 1. Obtener los datos del formulario
                const nombre = document.getElementById('nombre').value;
                const email = document.getElementById('email').value;
                const mensaje = document.getElementById('mensaje').value;

                // 2. Construir el enlace mailto:
                const subject = encodeURIComponent(`Consulta de ${nombre} (Clínica Dental)`);
                const body = encodeURIComponent(`Hola,\n\nSoy ${nombre} (${email}) y me gustaría hacer la siguiente consulta:\n\n"${mensaje}"\n\nSaludos.`);
                // Cambiamos el email de destino
                const mailtoLink = `mailto:info@clinicadental.com?subject=${subject}&body=${body}`;

                // 3. Mostrar la ventana modal de confirmación
                confirmModal.show();

                // 4. Intentar abrir el cliente de correo
                // Usamos un pequeño retraso para que el usuario vea el modal primero
                setTimeout(() => {
                    window.location.href = mailtoLink;
                }, 500); // Medio segundo de retraso
                
                // 5. Opcional: Limpiar el formulario después de un tiempo
                setTimeout(() => {
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                }, 2000); // Limpia después de 2 segundos
            }

        }, false); // El 'false' es para el 'useCapture'
    }
    
    
    // --- 2. ACTUALIZACIÓN ACTIVA DEL NAVBAR (ScrollSpy) ---
    // Bootstrap ya maneja esto a través de los atributos 'data-bs-spy' y 'data-bs-target' en el <body>
    // No se necesita JS adicional para esta funcionalidad básica.

    // --- 3. INICIALIZACIÓN DE CARRUSEL (Opcional) ---
    // El carrusel se inicializa automáticamente con 'data-bs-ride="carousel"'
    /*
    const testimonialCarousel = document.getElementById('testimonialCarousel');
    if (testimonialCarousel) {
        const carousel = new bootstrap.Carousel(testimonialCarousel, {
            interval: 6000, // Tiempo entre diapositivas
            wrap: true // Vuelve al principio al terminar
        });
    }
    */
});/*
 * Archivo: script.js
 * Descripción: Lógica de JavaScript para la Clínica Dental Sonrisa Perfecta.
 * Funcionalidades: Validación de formulario y simulación de envío de correo.
 */

// Espera a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. VALIDACIÓN DEL FORMULARIO DE CONTACTO ---

    // Selecciona el formulario
    const contactForm = document.getElementById('contactForm');
    
    // Instancia del Modal de Bootstrap
    const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            
            // Previene el envío por defecto
            event.preventDefault();
            event.stopPropagation();

            // Comprueba la validez del formulario usando Bootstrap
            if (!contactForm.checkValidity()) {
                // Si no es válido, muestra los mensajes de error
                contactForm.classList.add('was-validated');
            } else {
                // Si es válido, procede con la lógica de 'mailto' y modal
                contactForm.classList.add('was-validated'); // Muestra tildes verdes

                // 1. Obtener los datos del formulario
                const nombre = document.getElementById('nombre').value;
                const email = document.getElementById('email').value;
                const mensaje = document.getElementById('mensaje').value;

                // 2. Construir el enlace mailto:
                const subject = encodeURIComponent(`Consulta de ${nombre} (Clínica Dental)`);
                const body = encodeURIComponent(`Hola,\n\nSoy ${nombre} (${email}) y me gustaría hacer la siguiente consulta:\n\n"${mensaje}"\n\nSaludos.`);
                // Cambiamos el email de destino
                const mailtoLink = `mailto:info@clinicadental.com?subject=${subject}&body=${body}`;

                // 3. Mostrar la ventana modal de confirmación
                confirmModal.show();

                // 4. Intentar abrir el cliente de correo
                // Usamos un pequeño retraso para que el usuario vea el modal primero
                setTimeout(() => {
                    window.location.href = mailtoLink;
                }, 500); // Medio segundo de retraso
                
                // 5. Opcional: Limpiar el formulario después de un tiempo
                setTimeout(() => {
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                }, 2000); // Limpia después de 2 segundos
            }

        }, false); // El 'false' es para el 'useCapture'
    }
    
    
    // --- 2. ACTUALIZACIÓN ACTIVA DEL NAVBAR (ScrollSpy) ---
    // Bootstrap ya maneja esto a través de los atributos 'data-bs-spy' y 'data-bs-target' en el <body>
    // No se necesita JS adicional para esta funcionalidad básica.

    // --- 3. INICIALIZACIÓN DE CARRUSEL (Opcional) ---
    // El carrusel se inicializa automáticamente con 'data-bs-ride="carousel"'
    /*
    const testimonialCarousel = document.getElementById('testimonialCarousel');
    if (testimonialCarousel) {
        const carousel = new bootstrap.Carousel(testimonialCarousel, {
            interval: 6000, // Tiempo entre diapositivas
            wrap: true // Vuelve al principio al terminar
        });
    }
    */
});/*
 * Archivo: script.js
 * Descripción: Lógica de JavaScript para la Clínica Dental Sonrisa Perfecta.
 * Funcionalidades: Validación de formulario y simulación de envío de correo.
 */

// Espera a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. VALIDACIÓN DEL FORMULARIO DE CONTACTO ---

    // Selecciona el formulario
    const contactForm = document.getElementById('contactForm');
    
    // Instancia del Modal de Bootstrap
    const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            
            // Previene el envío por defecto
            event.preventDefault();
            event.stopPropagation();

            // Comprueba la validez del formulario usando Bootstrap
            if (!contactForm.checkValidity()) {
                // Si no es válido, muestra los mensajes de error
                contactForm.classList.add('was-validated');
            } else {
                // Si es válido, procede con la lógica de 'mailto' y modal
                contactForm.classList.add('was-validated'); // Muestra tildes verdes

                // 1. Obtener los datos del formulario
                const nombre = document.getElementById('nombre').value;
                const email = document.getElementById('email').value;
                const mensaje = document.getElementById('mensaje').value;

                // 2. Construir el enlace mailto:
                const subject = encodeURIComponent(`Consulta de ${nombre} (Clínica Dental)`);
                const body = encodeURIComponent(`Hola,\n\nSoy ${nombre} (${email}) y me gustaría hacer la siguiente consulta:\n\n"${mensaje}"\n\nSaludos.`);
                // Cambiamos el email de destino
                const mailtoLink = `mailto:info@clinicadental.com?subject=${subject}&body=${body}`;

                // 3. Mostrar la ventana modal de confirmación
                confirmModal.show();

                // 4. Intentar abrir el cliente de correo
                // Usamos un pequeño retraso para que el usuario vea el modal primero
                setTimeout(() => {
                    window.location.href = mailtoLink;
                }, 500); // Medio segundo de retraso
                
                // 5. Opcional: Limpiar el formulario después de un tiempo
                setTimeout(() => {
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                }, 2000); // Limpia después de 2 segundos
            }

        }, false); // El 'false' es para el 'useCapture'
    }
    
    
    // --- 2. ACTUALIZACIÓN ACTIVA DEL NAVBAR (ScrollSpy) ---
    // Bootstrap ya maneja esto a través de los atributos 'data-bs-spy' y 'data-bs-target' en el <body>
    // No se necesita JS adicional para esta funcionalidad básica.

    // --- 3. INICIALIZACIÓN DE CARRUSEL (Opcional) ---
    // El carrusel se inicializa automáticamente con 'data-bs-ride="carousel"'
    /*
    const testimonialCarousel = document.getElementById('testimonialCarousel');
    if (testimonialCarousel) {
        const carousel = new bootstrap.Carousel(testimonialCarousel, {
            interval: 6000, // Tiempo entre diapositivas
            wrap: true // Vuelve al principio al terminar
        });
    }
    */
});/*
 * Archivo: script.js
 * Descripción: Lógica de JavaScript para la Clínica Dental Sonrisa Perfecta.
 * Funcionalidades: Validación de formulario y simulación de envío de correo.
 */

// Espera a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. VALIDACIÓN DEL FORMULARIO DE CONTACTO ---

    // Selecciona el formulario
    const contactForm = document.getElementById('contactForm');
    
    // Instancia del Modal de Bootstrap
    const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            
            // Previene el envío por defecto
            event.preventDefault();
            event.stopPropagation();

            // Comprueba la validez del formulario usando Bootstrap
            if (!contactForm.checkValidity()) {
                // Si no es válido, muestra los mensajes de error
                contactForm.classList.add('was-validated');
            } else {
                // Si es válido, procede con la lógica de 'mailto' y modal
                contactForm.classList.add('was-validated'); // Muestra tildes verdes

                // 1. Obtener los datos del formulario
                const nombre = document.getElementById('nombre').value;
                const email = document.getElementById('email').value;
                const mensaje = document.getElementById('mensaje').value;

                // 2. Construir el enlace mailto:
                const subject = encodeURIComponent(`Consulta de ${nombre} (Clínica Dental)`);
                const body = encodeURIComponent(`Hola,\n\nSoy ${nombre} (${email}) y me gustaría hacer la siguiente consulta:\n\n"${mensaje}"\n\nSaludos.`);
                // Cambiamos el email de destino
                const mailtoLink = `mailto:info@clinicadental.com?subject=${subject}&body=${body}`;

                // 3. Mostrar la ventana modal de confirmación
                confirmModal.show();

                // 4. Intentar abrir el cliente de correo
                // Usamos un pequeño retraso para que el usuario vea el modal primero
                setTimeout(() => {
                    window.location.href = mailtoLink;
                }, 500); // Medio segundo de retraso
                
                // 5. Opcional: Limpiar el formulario después de un tiempo
                setTimeout(() => {
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                }, 2000); // Limpia después de 2 segundos
            }

        }, false); // El 'false' es para el 'useCapture'
    }
    
    
    // --- 2. ACTUALIZACIÓN ACTIVA DEL NAVBAR (ScrollSpy) ---
    // Bootstrap ya maneja esto a través de los atributos 'data-bs-spy' y 'data-bs-target' en el <body>
    // No se necesita JS adicional para esta funcionalidad básica.

    // --- 3. INICIALIZACIÓN DE CARRUSEL (Opcional) ---
    // El carrusel se inicializa automáticamente con 'data-bs-ride="carousel"'
    /*
    const testimonialCarousel = document.getElementById('testimonialCarousel');
    if (testimonialCarousel) {
        const carousel = new bootstrap.Carousel(testimonialCarousel, {
            interval: 6000, // Tiempo entre diapositivas
            wrap: true // Vuelve al principio al terminar
        });
    }
    */
});