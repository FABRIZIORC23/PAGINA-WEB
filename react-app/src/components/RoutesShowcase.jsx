import styles from './RoutesShowcase.module.css'

const routesData = [
    {
        id: 1,
        title: 'Ruta Clásica',
        badge: 'Principiante',
        description: 'Perfecta para principiantes. Recorre caminos seguros con vistas espectaculares del valle de Pachacámac.',
        duration: '3 horas',
        level: 'Nivel Fácil'
    },
    {
        id: 2,
        title: 'Ruta Aventura',
        badge: 'Intermedio',
        description: 'Para los que buscan más emoción. Terrenos variados con subidas, bajadas y paisajes increíbles.',
        duration: '4 horas',
        level: 'Nivel Medio'
    },
    {
        id: 3,
        title: 'Ruta Extrema',
        badge: 'Avanzado',
        description: '¡Adrenalina al máximo! Desafía los terrenos más difíciles y vive una experiencia inolvidable.',
        duration: '5 horas',
        level: 'Nivel Difícil'
    }
]

function RoutesShowcase() {
    return (
        <section id="rutas" className={styles.routesSection}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Nuestras Rutas</h2>
                <p className={styles.sectionDescription}>
                    Elige la aventura perfecta para ti. Desde recorridos tranquilos hasta desafíos extremos.
                </p>
            </div>

            <div className={styles.routesGrid}>
                {routesData.map((route) => (
                    <div key={route.id} className={styles.routeCard}>
                        <div className={styles.routeImage}>
                            <span className={styles.routeBadge}>{route.badge}</span>
                        </div>
                        <div className={styles.routeContent}>
                            <h3 className={styles.routeTitle}>{route.title}</h3>
                            <p className={styles.routeDescription}>{route.description}</p>
                            <div className={styles.routeDetails}>
                                <span className={styles.routeDetail}>{route.duration}</span>
                                <span className={styles.routeDetail}>{route.level}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default RoutesShowcase
