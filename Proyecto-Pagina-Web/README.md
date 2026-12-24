# KERMES Gestión & Procesos

Sitio público de consultoría empresarial de Monteros, Tucumán. Versión SEO local V2.3, publicada el 24/12/2026 en el proyecto institucional de Cloudflare Pages.

- Sitio institucional: https://www.kermesgestionyprocesos.com.ar/
- Alojamiento de producción: https://kermesgestionyprocesos.pages.dev/
- Despliegue V2.3: https://2098b8a1.kermesgestionyprocesos.pages.dev/
- Facebook: https://www.facebook.com/kermesgestionyprocesos/
- Instagram: https://www.instagram.com/kermesgestionyprocesos/

## Archivos
`dist/` es el directorio público estático: seis páginas, imágenes, CSS, JavaScript, favicon, robots.txt y sitemap.xml. No incluye credenciales ni datos de clientes. Se recomienda servir este directorio con HTTP local (por ejemplo `python -m http.server 8000 --directory dist`) porque las rutas son absolutas.

## Publicación
Publicar todos los archivos contenidos en `dist/` al proyecto Pages institucional existente. La versión anterior permanece en el historial de Git y Cloudflare. El dominio personalizado está pendiente de activación y se verifica por separado.

## Historial
La copia original de octubre está conservada en Git. V2.1 agregó SEO local y contactos WhatsApp; V2.2 agregó los enlaces a las redes oficiales en contacto y pie de todas las páginas, más la propiedad sameAs de Organization en los datos estructurados.

V2.3 incorpora Google Analytics opcional, con consentimiento previo, sin seguimiento publicitario y con medición de clics de contacto exclusivamente en el dominio institucional.
