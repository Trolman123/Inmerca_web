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

## Contenido y formulario

- Mantén las mismas claves en inglés y español en `js/translations.js`. Actualiza también el texto inglés de respaldo del HTML. Usa `data-i18n` para texto y reserva `data-i18n-html` para marcado local de confianza. Las opciones de cada selector deben tener el mismo orden en ambos idiomas y en el HTML.
- `js/quote.js` toma el destinatario del atributo `action` del formulario de escritorio. Si FormSubmit no confirma el envío, muestra un aviso y abre un borrador de correo. Móvil ofrece enlaces de contacto directo.

## Verificación

Ejecuta `node --test` desde la raíz con Node.js 22 o posterior. Las pruebas comprueban la estructura única, los recursos locales, las traducciones, las condiciones de ancho y las redirecciones configuradas.

Antes de publicar, revisa en el navegador los anchos 390, 720, 721, 900 y 1440 px. Cambia de idioma y de ancho con el formulario parcialmente completado. Comprueba que se mantienen los datos y que el menú se cierra con Escape. Para simular envíos sin generar solicitudes reales, intercepta el POST a FormSubmit con respuestas JSON `{"success":"true"}` y `{"success":"false"}`. Comprueba las rutas antiguas en una vista previa de Vercel.
