# Cuatri Pachacámac - Guía de Imágenes

## 📸 Cómo Agregar Tus Imágenes

### 1. Crear la Carpeta de Imágenes
Crea una carpeta llamada `images` en la raíz del proyecto:
```
cuatri-pachacamac/
├── backend/
├── css/
├── js/
├── images/          ← CREAR ESTA CARPETA
└── index.html
```

### 2. Imágenes Necesarias

#### **Imagen Hero (Principal)**
- **Nombre:** `hero-atv.jpg`
- **Tamaño recomendado:** 1920x1080px
- **Descripción:** Imagen impactante de cuatrimotos en acción, preferiblemente con paisaje de Pachacámac
- **Ubicación en CSS:** Línea 97 de `styles.css`

#### **Rutas (3 imágenes)**
1. **`route-clasica.jpg`**
   - Tamaño: 800x600px
   - Ruta tranquila, paisajes seguros
   
2. **`route-aventura.jpg`**
   - Tamaño: 800x600px
   - Terrenos variados, acción moderada
   
3. **`route-extrema.jpg`**
   - Tamaño: 800x600px
   - Acción extrema, terrenos difíciles

### 3. Activar las Imágenes en el CSS

Abre `css/styles.css` y busca estos comentarios:

**Para la imagen Hero (línea ~97):**
```css
.hero::before {
    background: var(--gradient-hero);
    /* DESCOMENTAR ESTAS LÍNEAS: */
    background-image: url('../images/hero-atv.jpg');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
}
```

**Para las imágenes de rutas (línea ~280):**
```css
.route-image {
    background: var(--gradient-primary);
    /* DESCOMENTAR ESTAS LÍNEAS: */
    background-image: url('../images/route-clasica.jpg');
    background-size: cover;
    background-position: center;
}
```

### 4. Personalización Adicional

#### Cambiar Colores
En `styles.css`, líneas 7-13, puedes modificar los colores:
```css
:root {
    --primary: #FF6B35;        /* Color principal (naranja) */
    --secondary: #F7931E;      /* Color secundario */
    --accent: #FFC107;         /* Color de acento */
}
```

#### Actualizar Información de Contacto
En `index.html`, busca la sección `<footer>` y actualiza:
- Dirección
- Teléfono
- Email
- Enlaces de redes sociales

## 🚀 Características Implementadas

✅ **Diseño Moderno y Profesional**
- Gradientes vibrantes (naranja/amarillo)
- Tipografía premium (Inter & Poppins de Google Fonts)
- Animaciones suaves y micro-interacciones

✅ **Secciones Completas**
- Hero con imagen de fondo
- Showcase de 3 rutas con cards
- Formulario de reservas mejorado
- Sección de características
- Footer profesional

✅ **Responsive Design**
- Adaptable a móviles, tablets y desktop
- Grid system flexible

✅ **Espacios para Imágenes**
- Hero background (1920x1080px)
- 3 cards de rutas (800x600px cada una)
- Placeholders visuales con gradientes

## 📱 Próximos Pasos Recomendados

1. **Agregar tus fotos reales** en la carpeta `images/`
2. **Actualizar información de contacto** en el footer
3. **Personalizar textos** de las rutas según tu negocio
4. **Configurar enlaces** de redes sociales
5. **Probar en dispositivos móviles**

## 🎨 Paleta de Colores

- **Primario:** #FF6B35 (Naranja energético)
- **Secundario:** #F7931E (Naranja cálido)
- **Acento:** #FFC107 (Amarillo brillante)
- **Oscuro:** #1a1a1a
- **Fondo:** #f8f9fa

¡Tu sitio web está listo para impresionar a tus clientes! 🏍️✨
