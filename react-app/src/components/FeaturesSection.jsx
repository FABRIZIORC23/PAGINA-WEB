import styles from './FeaturesSection.module.css'

function FeaturesSection() {
    const features = [
        {
            icon: '⚙',
            title: 'Equipos de Primera',
            description: 'Cuatrimotos modernas y bien mantenidas para tu seguridad y comodidad.'
        },
        {
            icon: '★',
            title: 'Guías Expertos',
            description: 'Personal capacitado que conoce cada rincón de Pachacámac.'
        },
        {
            icon: '◆',
            title: 'Seguridad Total',
            description: 'Equipos de protección completos y seguros en todas las rutas.'
        },
        {
            icon: '◉',
            title: 'Momentos Únicos',
            description: 'Paisajes increíbles y recuerdos que durarán para siempre.'
        }
    ]

    return (
        <section className={styles.featuresSection}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>¿Por Qué Elegirnos?</h2>
            </div>

            <div className={styles.featuresGrid}>
                {features.map((feature, index) => (
                    <div key={index} className={styles.featureCard}>
                        <div className={styles.featureIcon}>{feature.icon}</div>
                        <h3 className={styles.featureTitle}>{feature.title}</h3>
                        <p className={styles.featureDescription}>{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default FeaturesSection
