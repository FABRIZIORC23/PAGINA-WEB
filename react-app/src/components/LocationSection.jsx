import styles from './LocationSection.module.css'

function LocationSection() {
    return (
        <section className={styles.locationSection}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>¿Cómo Llegar?</h2>
                <p className={styles.sectionDescription}>
                    Encuentra la mejor ruta para llegar a Cuatri Pachacámac
                </p>
            </div>

            <div className={styles.locationContent}>
                <div className={styles.videoContainer}>
                    <video controls poster="/imagenes/cuatri_fondo.jpg">
                        <source src="/video/¡Así llegas a Cuatri Pachacamac! 🚗💨 🏁.mp4" type="video/mp4" />
                        Tu navegador no soporta el elemento de video.
                    </video>
                </div>

                <div className={styles.mapContainer}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.8!2d-76.9!3d-12.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDEyJzAwLjAiUyA3NsKwNTQnMDAuMCJX!5e0!3m2!1ses!2spe!4v1234567890"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>

            <div className={styles.locationInfo}>
                <div className={styles.infoCard}>
                    <div className={styles.infoIcon}>◉</div>
                    <h3>Dirección</h3>
                    <p>Pachacámac, Lima - Perú</p>
                </div>
                <div className={styles.infoCard}>
                    <div className={styles.infoIcon}>▲</div>
                    <h3>Tiempo de Viaje</h3>
                    <p>Desde Lima Centro: ~45 min</p>
                </div>
                <div className={styles.infoCard}>
                    <div className={styles.infoIcon}>■</div>
                    <h3>Estacionamiento</h3>
                    <p>Amplio y gratuito</p>
                </div>
            </div>
        </section>
    )
}

export default LocationSection
