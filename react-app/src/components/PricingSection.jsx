import styles from './PricingSection.module.css'

function PricingSection() {
    return (
        <section id="precios" className={styles.pricingSection}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Precios</h2>
                <p className={styles.sectionDescription}>
                    Tarifas transparentes y competitivas para tu aventura en cuatrimoto
                </p>
            </div>

            <div className={styles.pricingContainer}>
                <div className={`${styles.pricingCard} ${styles.featured}`}>
                    <div className={styles.pricingBadge}>Mejor Precio</div>
                    <div className={styles.pricingIcon}>▲</div>
                    <h3 className={styles.pricingTitle}>Cuatrimoto por Ruta</h3>
                    <div className={styles.pricingAmount}>
                        <span className={styles.currency}>S/</span>
                        <span className={styles.price}>85</span>
                        <span className={styles.period}>por ruta</span>
                    </div>
                    <ul className={styles.pricingFeatures}>
                        <li>✓ Equipo de protección completo</li>
                        <li>✓ Guía profesional incluido</li>
                        <li>✓ Seguro de accidentes</li>
                        <li>✓ Briefing de seguridad</li>
                        <li>✓ Todas las rutas disponibles</li>
                        <li>✓ Fotos de recuerdo</li>
                    </ul>
                    <div className={styles.pricingNote}>
                        <strong>Nota:</strong> Precio por cuatrimoto, no por persona. Cada cuatrimoto puede llevar hasta 2 personas.
                    </div>
                </div>

                <div className={styles.pricingExtras}>
                    <h3 className={styles.extrasTitle}>Información Adicional</h3>
                    <div className={styles.extrasGrid}>
                        <div className={styles.extraItem}>
                            <div className={styles.extraIcon}>●</div>
                            <h4>Grupos</h4>
                            <p>Descuentos especiales para grupos de 5+ cuatrimotos</p>
                        </div>
                        <div className={styles.extraItem}>
                            <div className={styles.extraIcon}>★</div>
                            <h4>Eventos</h4>
                            <p>Paquetes personalizados para cumpleaños y celebraciones</p>
                        </div>
                        <div className={styles.extraItem}>
                            <div className={styles.extraIcon}>■</div>
                            <h4>Corporativo</h4>
                            <p>Team building y eventos empresariales</p>
                        </div>
                        <div className={styles.extraItem}>
                            <div className={styles.extraIcon}>◆</div>
                            <h4>Pago</h4>
                            <p>Efectivo, transferencia o tarjeta</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PricingSection
