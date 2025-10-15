# Landing Page Moderna - Angular 18

Una landing page profesional y moderna construida con Angular 18, diseñada con las mejores prácticas de UX/UI.

## 🚀 Características

- ✅ Angular 18 (última versión)
- ✅ Diseño totalmente responsive
- ✅ Animaciones suaves y modernas
- ✅ Componentes modulares y reutilizables
- ✅ SCSS para estilos avanzados
- ✅ Standalone Components
- ✅ Signals de Angular
- ✅ Formulario de contacto funcional

## 📦 Componentes incluidos

1. **Navbar** - Barra de navegación fija con menú hamburguesa responsive
2. **Hero** - Sección principal con CTA y estadísticas
3. **Features** - Grid de características con iconos y hover effects
4. **Testimonials** - Testimonios de clientes con diseño gradient
5. **Contact** - Formulario de contacto completamente funcional
6. **Footer** - Footer completo con redes sociales y enlaces

## 🛠️ Requisitos

- Node.js 20.19+ (se configuró con nvm)
- npm 10+

## 📥 Instalación

1. Asegúrate de estar usando Node.js 20:
```bash
nvm use
```

2. Instala las dependencias:
```bash
npm install
```

## 🚀 Desarrollo

Para iniciar el servidor de desarrollo:

```bash
npm start
```

O también:

```bash
ng serve
```

Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente cuando hagas cambios.

## 🏗️ Build

Para construir el proyecto para producción:

```bash
npm run build
```

Los archivos compilados se guardarán en el directorio `dist/`.

## 🎨 Personalización

### Colores

Los colores principales se pueden modificar en `src/styles.scss`:

```scss
:root {
  --primary-color: #6366f1;
  --primary-dark: #4f46e5;
  --primary-light: #818cf8;
  --secondary-color: #10b981;
  --accent-color: #f59e0b;
  // ... más variables
}
```

### Contenido

Cada componente tiene su propio archivo TypeScript donde puedes modificar el contenido:

- **Hero**: `src/app/components/hero/hero.html`
- **Features**: `src/app/components/features/features.ts` (array `features`)
- **Testimonials**: `src/app/components/testimonials/testimonials.ts` (array `testimonials`)
- **Footer**: `src/app/components/footer/footer.html`

### Marca

Cambia "TuMarca" por tu nombre de marca en:
- `src/app/components/navbar/navbar.html`
- `src/app/components/footer/footer.html`

## 📱 Responsive

La landing page está completamente optimizada para:
- 📱 Mobile (< 768px)
- 💻 Tablet (768px - 968px)
- 🖥️ Desktop (> 968px)

## 🎯 Estructura del proyecto

```
landing-page/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/
│   │   │   ├── hero/
│   │   │   ├── features/
│   │   │   ├── testimonials/
│   │   │   ├── contact/
│   │   │   └── footer/
│   │   ├── app.ts
│   │   ├── app.html
│   │   └── app.scss
│   ├── styles.scss
│   └── index.html
├── angular.json
├── package.json
└── tsconfig.json
```

## 🤝 Soporte

Si tienes alguna pregunta o necesitas ayuda, no dudes en contactarnos.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

---

Desarrollado con ❤️ usando Angular 18
