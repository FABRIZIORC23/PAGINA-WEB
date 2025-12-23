# Cuatri Pachacámac - React App

## 🚀 Inicio Rápido

### 1. Instalar Dependencias (si no se instalaron automáticamente)
```bash
cd react-app
npm install
```

### 2. Iniciar Servidor de Desarrollo
```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173`

### 3. Asegúrate de que XAMPP esté corriendo
El backend PHP debe estar corriendo en `http://localhost/cuatri-pachacamac/`

## 📁 Estructura del Proyecto

```
react-app/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Hero.jsx
│   │   ├── Hero.module.css
│   │   ├── RoutesShowcase.jsx
│   │   ├── RoutesShowcase.module.css
│   │   ├── ReservationForm.jsx
│   │   ├── ReservationForm.module.css
│   │   ├── PricingSection.jsx
│   │   ├── PricingSection.module.css
│   │   ├── AboutSection.jsx
│   │   ├── AboutSection.module.css
│   │   ├── FeaturesSection.jsx
│   │   ├── FeaturesSection.module.css
│   │   ├── LocationSection.jsx
│   │   ├── LocationSection.module.css
│   │   ├── Footer.jsx
│   │   └── Footer.module.css
│   ├── App.jsx              # Componente principal
│   ├── App.css
│   ├── index.css            # Estilos globales
│   └── main.jsx
├── public/                  # Archivos estáticos
│   ├── imagenes/           # Copiar carpeta imagenes aquí
│   └── video/              # Copiar carpeta video aquí
├── vite.config.js          # Configuración de Vite
└── package.json
```

## 📸 Copiar Assets

Si tienes imágenes y videos, cópialos manualmente:

1. Copia la carpeta `imagenes` a `react-app/public/imagenes`
2. Copia la carpeta `video` a `react-app/public/video`

## 🔧 Configuración del Backend

El proxy de Vite está configurado para redirigir las llamadas a `/backend/*` al servidor XAMPP:

```javascript
// vite.config.js
proxy: {
  '/backend': {
    target: 'http://localhost',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/backend/, '/cuatri-pachacamac/backend')
  }
}
```

## 🎨 Características

- ✅ **React 18** con Vite
- ✅ **CSS Modules** para estilos aislados
- ✅ **Formulario de reservas** con validaciones completas
- ✅ **Integración con backend PHP** existente
- ✅ **Diseño responsive** para todos los dispositivos
- ✅ **Animaciones y transiciones** suaves
- ✅ **Gradientes modernos** y diseño premium

## 📦 Build para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en `react-app/dist/`

Para previsualizar el build:
```bash
npm run preview
```

## 🔗 Integración con Backend PHP

El formulario de reservas se comunica con:
- `/backend/validar_disponibildad.php` - Validar disponibilidad
- `/backend/crear_reserva.php` - Crear reserva

No se requieren cambios en el backend PHP existente.

## 🎯 Próximos Pasos

1. Copia las carpetas `imagenes` y `video` a `public/`
2. Inicia el servidor de desarrollo con `npm run dev`
3. Verifica que XAMPP esté corriendo
4. Prueba el formulario de reservas
5. Revisa el diseño en diferentes tamaños de pantalla

## 🐛 Solución de Problemas

**Error: Cannot find module**
```bash
cd react-app
npm install
```

**Error: Backend no responde**
- Verifica que XAMPP esté corriendo
- Verifica que la base de datos esté configurada
- Revisa la consola del navegador para errores

**Error: Imágenes no se muestran**
- Asegúrate de copiar las carpetas `imagenes` y `video` a `public/`
- Verifica las rutas en los componentes

## 📝 Notas

- El proyecto original HTML/CSS/JS permanece intacto en la raíz
- React app está en la carpeta `react-app/`
- Ambas versiones pueden coexistir
