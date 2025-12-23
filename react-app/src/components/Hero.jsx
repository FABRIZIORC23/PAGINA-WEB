import styles from './Hero.module.css'

function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.heroContent}>
                <h1>Aventura Extrema en Cuatrimotos</h1>
                <p className={styles.heroSubtitle}>
                    Descubre los mejores paisajes de Pachacámac con adrenalina pura
                </p>
                <div className={styles.heroFeatures}>
                    <div className={styles.heroFeature}>Rutas Guiadas</div>
                    <div className={styles.heroFeature}>Equipos Profesionales</div>
                    <div className={styles.heroFeature}>Seguridad Garantizada</div>
                </div>
            </div>
        </section>
    )
}

export default Hero
