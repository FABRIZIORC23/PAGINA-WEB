import { useState } from 'react'
import styles from './Header.module.css'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            setIsMenuOpen(false)
        }
    }

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo} onClick={() => scrollToSection('inicio')}>
                    <img
                        src="/imagenes/ICONO.jpg"
                        alt="Cuatri Pachacamac Logo"
                        className={styles.logoImage}
                    />
                    <span className={styles.brandName}>CUATRI PACHACAMAC</span>
                </div>

                <button
                    className={styles.menuToggle}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
                    <ul className={styles.navList}>
                        <li>
                            <a
                                href="#inicio"
                                onClick={(e) => {
                                    e.preventDefault()
                                    scrollToSection('inicio')
                                }}
                            >
                                INICIO
                            </a>
                        </li>
                        <li>
                            <a
                                href="#nosotros"
                                onClick={(e) => {
                                    e.preventDefault()
                                    scrollToSection('nosotros')
                                }}
                            >
                                QUIÉNES SOMOS
                            </a>
                        </li>
                        <li>
                            <a
                                href="#rutas"
                                onClick={(e) => {
                                    e.preventDefault()
                                    scrollToSection('rutas')
                                }}
                            >
                                NUESTRAS RUTAS
                            </a>
                        </li>
                        <li>
                            <a
                                href="#precios"
                                onClick={(e) => {
                                    e.preventDefault()
                                    scrollToSection('precios')
                                }}
                            >
                                PRECIOS
                            </a>
                        </li>
                        <li>
                            <a
                                href="#preguntas"
                                onClick={(e) => {
                                    e.preventDefault()
                                    scrollToSection('preguntas')
                                }}
                            >
                                PREGUNTAS FRECUENTES
                            </a>
                        </li>
                        <li>
                            <a
                                href="#reservar"
                                onClick={(e) => {
                                    e.preventDefault()
                                    scrollToSection('reservar')
                                }}
                                className={styles.ctaButton}
                            >
                                RESERVAR AHORA
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header
