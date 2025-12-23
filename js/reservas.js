document.getElementById('formReserva').addEventListener('submit', async function (e) {
    e.preventDefault();

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;

    // Obtener valores
    const fecha = document.getElementById('fecha').value;
    const cuatrimotos = parseInt(document.getElementById('cuatrimotos').value);
    const personas = parseInt(document.getElementById('personas').value);
    const telefono = document.getElementById('telefono').value;

    // VALIDACIONES COMPLETAS

    // 1. Validar fecha futura
    const fechaSeleccionada = new Date(fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaSeleccionada < hoy) {
        alert('⚠️ Por favor selecciona una fecha futura');
        document.getElementById('fecha').focus();
        return;
    }

    // 2. Validar que cuatrimotos no excedan personas
    if (cuatrimotos > personas) {
        alert('⚠️ Error de lógica:\n\nNo puedes tener más cuatrimotos que personas.\n\nEjemplo correcto:\n• 2 personas = máximo 2 cuatrimotos\n• 5 personas = máximo 5 cuatrimotos');
        document.getElementById('cuatrimotos').focus();
        return;
    }

    // 3. Validar mínimo 1 cuatrimoto por persona (máximo 2 personas por cuatrimoto)
    if (personas > cuatrimotos * 2) {
        alert('⚠️ Capacidad excedida:\n\nMáximo 2 personas por cuatrimoto.\n\nPara ' + personas + ' personas necesitas mínimo ' + Math.ceil(personas / 2) + ' cuatrimotos.');
        document.getElementById('cuatrimotos').focus();
        return;
    }

    // 4. Validar formato de teléfono peruano
    const telefonoRegex = /^(\+51|51)?[9]\d{8}$/;
    const telefonoLimpio = telefono.replace(/[\s\-()]/g, '');

    if (!telefonoRegex.test(telefonoLimpio)) {
        alert('⚠️ Formato de teléfono inválido:\n\nFormatos aceptados:\n• 999999999 (9 dígitos)\n• +51999999999\n• 51999999999\n\nDebe empezar con 9');
        document.getElementById('telefono').focus();
        return;
    }

    // 5. Validar cantidad mínima
    if (cuatrimotos < 1) {
        alert('⚠️ Debes reservar al menos 1 cuatrimoto');
        document.getElementById('cuatrimotos').focus();
        return;
    }

    if (personas < 1) {
        alert('⚠️ Debe haber al menos 1 persona');
        document.getElementById('personas').focus();
        return;
    }

    // Deshabilitar botón y mostrar loading
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ Procesando...';
    submitBtn.style.opacity = '0.7';

    try {
        const formData = new FormData();
        formData.append('ruta', document.getElementById('ruta').value);
        formData.append('grupo', document.getElementById('grupo').value);
        formData.append('fecha', fecha);
        formData.append('cuatrimotos', cuatrimotos);
        formData.append('personas', personas);
        formData.append('nombre', document.getElementById('nombre').value);
        formData.append('telefono', telefonoLimpio);

        /* VALIDAR DISPONIBILIDAD */
        submitBtn.textContent = '🔍 Verificando disponibilidad...';

        const validacion = await fetch('backend/validar_disponibildad.php', {
            method: 'POST',
            body: formData
        });

        if (!validacion.ok) {
            throw new Error('Error al verificar disponibilidad');
        }

        const disponible = await validacion.json();

        if (!disponible.disponible) {
            alert("⚠️ Horario lleno\n\nEste horario ya no tiene disponibilidad.\nPor favor elige otra fecha u horario.");
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
            submitBtn.style.opacity = '1';
            return;
        }

        /* CREAR RESERVA */
        submitBtn.textContent = '💾 Creando reserva...';

        const respuesta = await fetch('backend/crear_reserva.php', {
            method: 'POST',
            body: formData
        });

        if (!respuesta.ok) {
            throw new Error('Error al crear la reserva');
        }

        const resultado = await respuesta.json();

        if (resultado.success) {
            // Éxito
            submitBtn.textContent = '✅ ¡Reserva exitosa!';
            submitBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';

            alert("🎉 ¡Reserva creada con éxito!\n\n📋 Resumen:\n• " + personas + " persona(s)\n• " + cuatrimotos + " cuatrimoto(s)\n• Fecha: " + fecha + "\n\n¡Te esperamos en Cuatri Pachacámac! 🏍️💨");

            // Reset form después de 2 segundos
            setTimeout(() => {
                document.getElementById('formReserva').reset();
                submitBtn.textContent = originalBtnText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }, 2000);
        } else {
            throw new Error(resultado.error || 'Error desconocido');
        }

    } catch (error) {
        console.error('Error:', error);
        alert('❌ Hubo un problema al procesar tu reserva.\n\nPor favor intenta nuevamente o contáctanos directamente:\n📞 +51 999 999 999\n📧 info@cuatripachacamac.com');

        // Restaurar botón
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
    }
});

// VALIDACIONES EN TIEMPO REAL

// Validar cuatrimotos vs personas
document.getElementById('cuatrimotos').addEventListener('input', function () {
    validarCantidades();
});

document.getElementById('personas').addEventListener('input', function () {
    validarCantidades();
});

function validarCantidades() {
    const cuatrimotos = parseInt(document.getElementById('cuatrimotos').value) || 0;
    const personas = parseInt(document.getElementById('personas').value) || 0;
    const cuatrimotosInput = document.getElementById('cuatrimotos');
    const personasInput = document.getElementById('personas');

    // Limpiar mensajes previos
    cuatrimotosInput.setCustomValidity('');
    personasInput.setCustomValidity('');

    // Validar que cuatrimotos no excedan personas
    if (cuatrimotos > personas && personas > 0) {
        cuatrimotosInput.setCustomValidity('No puedes tener más cuatrimotos que personas');
        cuatrimotosInput.style.borderColor = '#dc3545';
    } else {
        cuatrimotosInput.style.borderColor = '';
    }

    // Validar máximo 2 personas por cuatrimoto
    if (personas > cuatrimotos * 2 && cuatrimotos > 0) {
        personasInput.setCustomValidity('Máximo 2 personas por cuatrimoto. Necesitas ' + Math.ceil(personas / 2) + ' cuatrimotos');
        personasInput.style.borderColor = '#dc3545';
    } else {
        personasInput.style.borderColor = '';
    }
}

// Validar teléfono en tiempo real
document.getElementById('telefono').addEventListener('input', function () {
    const telefono = this.value.replace(/[\s\-()]/g, '');
    const telefonoRegex = /^(\+51|51)?[9]\d{8}$/;

    if (telefono.length > 0 && !telefonoRegex.test(telefono)) {
        this.setCustomValidity('Formato: 999999999 (debe empezar con 9)');
        this.style.borderColor = '#dc3545';
    } else {
        this.setCustomValidity('');
        this.style.borderColor = '';
    }
});

// Establecer fecha mínima como hoy
document.addEventListener('DOMContentLoaded', function () {
    const fechaInput = document.getElementById('fecha');
    const hoy = new Date().toISOString().split('T')[0];
    fechaInput.setAttribute('min', hoy);

    // Agregar tooltips/placeholders informativos
    document.getElementById('cuatrimotos').setAttribute('title', 'Máximo igual al número de personas');
    document.getElementById('personas').setAttribute('title', 'Máximo 2 personas por cuatrimoto');
    document.getElementById('telefono').setAttribute('placeholder', 'Ej: 999999999');
});
