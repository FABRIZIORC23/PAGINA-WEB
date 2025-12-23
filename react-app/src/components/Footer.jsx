import styles from './Footer.module.css'

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <div className={styles.footerSection}>
                    <h3>Cuatri Pachacámac</h3>
                    <p>La mejor experiencia en cuatrimotos en Lima. Aventura, seguridad y diversión garantizada.</p>
                    <div className={styles.socialLinks}>
                        <a
                            href="https://www.facebook.com/profile.php?id=100064567997098&locale=es_LA"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialLink}
                            title="Facebook"
                        >
                            📘
                        </a>
                        <a
                            href="https://www.instagram.com/cuatripachacamac/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialLink}
                            title="Instagram"
                        >
                            📷
                        </a>
                        <a
                            href="https://www.tiktok.com/@cuatripachacamac"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialLink}
                            title="TikTok"
                        >
                            🎵
                        </a>
                    </div>
                </div>

                <div className={styles.footerSection}>
                    <h3>Contacto</h3>
                    <p>📍 Pachacámac, Lima - Perú</p>
                    <p>📞 +51 999 999 999</p>
                    <p>✉️ info@cuatripachacamac.com</p>
                </div>

                <div className={styles.footerSection}>
                    <h3>Horarios</h3>
                    <p>Lunes a Domingo</p>
                    <p>09:00 AM - 06:00 PM</p>
                    <p>Reservas 24/7 online</p>
                </div>

                <div className={styles.footerSection}>
                    <h3>Enlaces</h3>
                    <p><a href="#rutas">Nuestras Rutas</a></p>
                    <p><a href="#reservas">Reservar</a></p>
                    <p><a href="#galeria">Galería</a></p>
                    <p><a href="#contacto">Contacto</a></p>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <p>&copy; 2025 Cuatri Pachacámac. Todos los derechos reservados.</p>
            </div>
        </footer>
    )
}

export default Footer
