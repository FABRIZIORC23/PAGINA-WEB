import styles from './AboutSection.module.css'

function AboutSection() {
    return (
        <section className={styles.aboutSection}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Sobre Nosotros</h2>
                <p className={styles.sectionDescription}>
                    Conoce la historia detrás de la mejor experiencia en cuatrimotos de Lima
                </p>
            </div>

            <div className={styles.aboutContent}>
                <div className={styles.aboutText}>
                    <h3 className={styles.aboutSubtitle}>Nuestra Historia</h3>
                    <p>
                        Desde 2015, <strong>Cuatri Pachacamac</strong> ha sido el destino preferido para los amantes de la
                        aventura y la adrenalina en Lima. Nacimos con la visión de ofrecer experiencias únicas en cuatrimoto,
                        combinando la emoción del deporte extremo con la seguridad y profesionalismo que nuestros clientes merecen.
                    </p>
                    <p>
                        Ubicados en el corazón de Pachacamac, contamos con más de <strong>50 hectáreas</strong> de terreno
                        especialmente diseñado para rutas de todos los niveles. Nuestro equipo está conformado por guías
                        certificados con años de experiencia, quienes conocen cada rincón del valle y están comprometidos
                        con brindarte la mejor experiencia posible.
                    </p>
                    <p>
                        Con más de <strong>10,000 aventureros satisfechos</strong>, nos enorgullece ser líderes en turismo
                        de aventura en la zona sur de Lima. Cada cuatrimoto de nuestra flota recibe mantenimiento constante
                        y todos nuestros equipos de protección cumplen con los más altos estándares de seguridad.
                    </p>
                </div>

                <div className={styles.aboutStats}>
                    <div className={styles.statCard}>
                        <div className={styles.statNumber}>10+</div>
                        <div className={styles.statLabel}>Años de Experiencia</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statNumber}>10K+</div>
                        <div className={styles.statLabel}>Clientes Felices</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statNumber}>50+</div>
                        <div className={styles.statLabel}>Hectáreas de Terreno</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statNumber}>100%</div>
                        <div className={styles.statLabel}>Seguridad Garantizada</div>
                    </div>
                </div>

                <div className={styles.aboutMission}>
                    <div className={styles.missionCard}>
                        <div className={styles.missionIcon}>◉</div>
                        <h4>Nuestra Misión</h4>
                        <p>Brindar experiencias de aventura inolvidables, priorizando la seguridad y satisfacción de nuestros clientes.</p>
                    </div>
                    <div className={styles.missionCard}>
                        <div className={styles.missionIcon}>★</div>
                        <h4>Nuestra Visión</h4>
                        <p>Ser el referente #1 en turismo de aventura en cuatrimotos en todo el Perú.</p>
                    </div>
                    <div className={styles.missionCard}>
                        <div className={styles.missionIcon}>◆</div>
                        <h4>Nuestros Valores</h4>
                        <p>Seguridad, profesionalismo, pasión por la aventura y compromiso con la excelencia.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection
