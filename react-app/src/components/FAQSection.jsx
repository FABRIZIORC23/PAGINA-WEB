import { useState } from 'react'
import styles from './FAQSection.module.css'

function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null)

    const faqs = [
        {
            question: '¿Necesito experiencia previa para manejar una cuatrimoto?',
            answer: 'No es necesario tener experiencia previa. Nuestros guías te darán una capacitación completa antes de iniciar el recorrido, explicándote todos los controles y técnicas básicas de manejo.'
        },
        {
            question: '¿Qué incluye el precio del tour?',
            answer: 'El precio incluye el alquiler de la cuatrimoto, equipo de protección completo (casco, guantes, rodilleras), guía profesional, seguro de accidentes y agua embotellada durante el recorrido.'
        },
        {
            question: '¿Cuál es la edad mínima para conducir?',
            answer: 'La edad mínima para conducir una cuatrimoto es de 16 años. Los menores de edad deben estar acompañados por un adulto responsable y presentar autorización firmada por sus padres o tutores.'
        },
        {
            question: '¿Qué debo llevar el día del tour?',
            answer: 'Recomendamos llevar ropa cómoda que puedas ensuciar, zapatos cerrados (preferiblemente botas), bloqueador solar, lentes de sol y una muda de ropa extra. Nosotros proporcionamos todo el equipo de seguridad.'
        },
        {
            question: '¿Puedo cancelar o reprogramar mi reserva?',
            answer: 'Sí, puedes cancelar o reprogramar tu reserva con hasta 48 horas de anticipación sin costo adicional. Para cancelaciones con menos de 48 horas, se aplicará un cargo del 50% del valor total.'
        },
        {
            question: '¿Qué medidas de seguridad tienen?',
            answer: 'Contamos con equipos de protección certificados, cuatrimotos con mantenimiento constante, guías capacitados en primeros auxilios, seguro de accidentes para todos los participantes y comunicación por radio en todo momento.'
        },
        {
            question: '¿Cuántas personas pueden ir en una cuatrimoto?',
            answer: 'Nuestras cuatrimotos son individuales para garantizar la mejor experiencia y seguridad. Sin embargo, para grupos grandes ofrecemos descuentos especiales y tours personalizados.'
        },
        {
            question: '¿Realizan tours en días lluviosos?',
            answer: 'Por seguridad, no realizamos tours durante lluvias intensas. En caso de mal clima, te contactaremos para reprogramar tu reserva sin costo adicional o proceder con el reembolso completo.'
        }
    ]

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <section id="preguntas" className={styles.faqSection}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Preguntas Frecuentes</h2>
                <p className={styles.sectionDescription}>
                    Encuentra respuestas a las dudas más comunes sobre nuestros tours
                </p>
            </div>

            <div className={styles.faqContainer}>
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className={`${styles.faqItem} ${openIndex === index ? styles.faqItemOpen : ''}`}
                    >
                        <button
                            className={styles.faqQuestion}
                            onClick={() => toggleFAQ(index)}
                            aria-expanded={openIndex === index}
                        >
                            <span>{faq.question}</span>
                            <span className={styles.faqIcon}>
                                {openIndex === index ? '−' : '+'}
                            </span>
                        </button>
                        <div className={styles.faqAnswer}>
                            <p>{faq.answer}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default FAQSection
