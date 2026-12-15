# INMERCA

Sitio estático en HTML, CSS y JavaScript. No necesita compilación ni dependencias de producción.

## Desarrollo local

Desde la raíz, ejecuta `python3 -m http.server 8000 --bind 127.0.0.1` y abre [localhost](http://127.0.0.1:8000/).

## Diseño responsive

- `index.html` contiene todas las secciones. El ancho del navegador determina el diseño y se puede cambiar sin recargar. Los parámetros antiguos `?view=` y las preferencias de vista guardadas ya no intervienen.
- `css/base.css` reúne tipografías, variables y estilos comunes. Los atributos `media` de los enlaces en el HTML activan `css/mobile.css` hasta 720 px inclusive y `css/style.css` por encima. El menú compacto aparece hasta 900 px. Entre 600 y 720 px se conserva la columna móvil centrada de 480 px.
- Mantén los elementos comunes en un único lugar. Usa `mobile-only` y `desktop-only` para diferencias de contenido como textos abreviados o acciones de contacto. Para reorganizar fotos, cambia el orden visual en CSS.
- `css/motion.css` y `js/motion.js` gestionan animaciones y navegación. Si cambia el punto de corte, revisa también las consultas de medios de estos archivos.
- En Vercel, los antiguos enlaces a `/mobile` y `/mobile.html` redirigen a la raíz. El servidor de Python solo sirve los archivos locales.
