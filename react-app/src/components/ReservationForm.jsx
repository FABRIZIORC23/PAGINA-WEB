import { useState } from 'react'
import styles from './ReservationForm.module.css'

function ReservationForm() {
    const [formData, setFormData] = useState({
        ruta: '',
        fecha: '',
        grupo: '',
        cuatrimotos: '',
        personas: '',
        nombre: '',
        telefono: ''
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [buttonText, setButtonText] = useState('🏍️ Reservar Ahora')

    const handleChange = (e) => {
        const { id, value } = e.target
        setFormData(prev => ({
            ...prev,
            [id]: value
        }))
    }

    const validateForm = () => {
        const { fecha, cuatrimotos, personas, telefono } = formData

        // Validar fecha futura
        const fechaSeleccionada = new Date(fecha)
        const hoy = new Date()
        hoy.setHours(0, 0, 0, 0)

        if (fechaSeleccionada < hoy) {
            alert('⚠️ Por favor selecciona una fecha futura')
            return false
        }

        const cuatrimotosNum = parseInt(cuatrimotos)
        const personasNum = parseInt(personas)

        // Validar que cuatrimotos no excedan personas
        if (cuatrimotosNum > personasNum) {
            alert('⚠️ Error de lógica:\\n\\nNo puedes tener más cuatrimotos que personas.\\n\\nEjemplo correcto:\\n• 2 personas = máximo 2 cuatrimotos\\n• 5 personas = máximo 5 cuatrimotos')
            return false
        }

        // Validar máximo 2 personas por cuatrimoto
        if (personasNum > cuatrimotosNum * 2) {
            alert(`⚠️ Capacidad excedida:\\n\\nMáximo 2 personas por cuatrimoto.\\n\\nPara ${personasNum} personas necesitas mínimo ${Math.ceil(personasNum / 2)} cuatrimotos.`)
            return false
        }

        // Validar formato de teléfono peruano
        const telefonoRegex = /^(\+51|51)?[9]\d{8}$/
        const telefonoLimpio = telefono.replace(/[\s\-()]/g, '')

        if (!telefonoRegex.test(telefonoLimpio)) {
            alert('⚠️ Formato de teléfono inválido:\\n\\nFormatos aceptados:\\n• 999999999 (9 dígitos)\\n• +51999999999\\n• 51999999999\\n\\nDebe empezar con 9')
            return false
        }

        // Validar cantidad mínima
        if (cuatrimotosNum < 1) {
            alert('⚠️ Debes reservar al menos 1 cuatrimoto')
            return false
        }

        if (personasNum < 1) {
            alert('⚠️ Debe haber al menos 1 persona')
            return false
        }

        return true
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)
        setButtonText('⏳ Procesando...')

        try {
            const telefonoLimpio = formData.telefono.replace(/[\s\-()]/g, '')
            const formDataToSend = new FormData()

            Object.keys(formData).forEach(key => {
                if (key === 'telefono') {
                    formDataToSend.append(key, telefonoLimpio)
                } else {
                    formDataToSend.append(key, formData[key])
                }
            })

            // Validar disponibilidad
            setButtonText('🔍 Verificando disponibilidad...')

            const validacion = await fetch('/backend/validar_disponibildad.php', {
                method: 'POST',
                body: formDataToSend
            })

            if (!validacion.ok) {
                throw new Error('Error al verificar disponibilidad')
            }

            const disponible = await validacion.json()

            if (!disponible.disponible) {
                alert("⚠️ Horario lleno\\n\\nEste horario ya no tiene disponibilidad.\\nPor favor elige otra fecha u horario.")
                setIsSubmitting(false)
                setButtonText('🏍️ Reservar Ahora')
                return
            }

            // Crear reserva
            setButtonText('💾 Creando reserva...')

            const respuesta = await fetch('/backend/crear_reserva.php', {
                method: 'POST',
                body: formDataToSend
            })

            if (!respuesta.ok) {
                throw new Error('Error al crear la reserva')
            }

            const resultado = await respuesta.json()

            if (resultado.success) {
                setButtonText('✅ ¡Reserva exitosa!')

                alert(`🎉 ¡Reserva creada con éxito!\\n\\n📋 Resumen:\\n• ${formData.personas} persona(s)\\n• ${formData.cuatrimotos} cuatrimoto(s)\\n• Fecha: ${formData.fecha}\\n\\n¡Te esperamos en Cuatri Pachacámac! 🏍️💨`)

                // Reset form
                setTimeout(() => {
                    setFormData({
                        ruta: '',
                        fecha: '',
                        grupo: '',
                        cuatrimotos: '',
                        personas: '',
                        nombre: '',
                        telefono: ''
                    })
                    setButtonText('🏍️ Reservar Ahora')
                    setIsSubmitting(false)
                }, 2000)
            } else {
                throw new Error(resultado.error || 'Error desconocido')
            }

        } catch (error) {
            console.error('Error:', error)
            alert('❌ Hubo un problema al procesar tu reserva.\\n\\nPor favor intenta nuevamente o contáctanos directamente:\\n📞 +51 999 999 999\\n📧 info@cuatripachacamac.com')

            setButtonText('🏍️ Reservar Ahora')
            setIsSubmitting(false)
        }
    }

    // Establecer fecha mínima como hoy
    const today = new Date().toISOString().split('T')[0]

    return (
        <section id="reservar" className={styles.reservationSection}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Reserva tu Aventura</h2>
                <p className={styles.sectionDescription}>
                    Completa el formulario y asegura tu lugar en la mejor experiencia en cuatrimotos.
                </p>
            </div>

            <div className={styles.formContainer}>
                <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label htmlFor="ruta">Ruta</label>
                        <select id="ruta" value={formData.ruta} onChange={handleChange} required>
                            <option value="">Seleccione una ruta</option>
                            <option value="1">Ruta Clásica</option>
                            <option value="2">Ruta Aventura</option>
                            <option value="3">Ruta Extrema</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="fecha">Fecha</label>
                        <input
                            type="date"
                            id="fecha"
                            value={formData.fecha}
                            onChange={handleChange}
                            min={today}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="grupo">Horario</label>
                        <select id="grupo" value={formData.grupo} onChange={handleChange} required>
                            <option value="">Seleccione horario</option>
                            <option value="1">Mañana (09:00 - 12:00)</option>
                            <option value="2">Mañana / Tarde (12:00 - 15:00)</option>
                            <option value="3">Tarde / Noche (15:00 - 18:00)</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="cuatrimotos">Cuatrimotos</label>
                        <input
                            type="number"
                            id="cuatrimotos"
                            value={formData.cuatrimotos}
                            onChange={handleChange}
                            min="1"
                            max="10"
                            placeholder="Cantidad de cuatrimotos"
                            title="Máximo igual al número de personas"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="personas">Personas</label>
                        <input
                            type="number"
                            id="personas"
                            value={formData.personas}
                            onChange={handleChange}
                            min="1"
                            max="20"
                            placeholder="Número de personas"
                            title="Máximo 2 personas por cuatrimoto"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="nombre">Nombre Completo</label>
                        <input
                            type="text"
                            id="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Tu nombre completo"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="telefono">Teléfono</label>
                        <input
                            type="tel"
                            id="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            placeholder="Ej: 999999999"
                            required
                        />
                    </div>

                    <button type="submit" disabled={isSubmitting}>
                        {buttonText}
                    </button>
                </form>
            </div>
        </section>
    )
}

export default ReservationForm
