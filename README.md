# Soda Kachi

Sitio estático para Soda Kachi, Cachí, Cartago. Montserrat está alojada localmente en `public/fonts/` bajo SIL Open Font License; el respaldo usa fuentes del sistema. El mapa es un embed de Google Maps y requiere conexión a internet.

## Estructura

```text
public/
  index.html
  menu.html
  404.html
  styles.css
  _headers
  img/
  fonts/
wrangler.jsonc
.gitignore
README.md
```

## Publicar con GitHub y Cloudflare Workers

1. Crea un repositorio vacío en GitHub.
2. Desde esta carpeta, agrega y publica los archivos:

   ```sh
   git init
   git add public wrangler.jsonc .gitignore README.md
   git commit -m "Crear sitio de Soda Kachi"
   git branch -M main
   git remote add origin https://github.com/USUARIO/soda-kachi.git
   git push -u origin main
   ```

3. En Cloudflare, abre **Workers & Pages**, elige **Create application** y conecta el repositorio.
4. Configura el despliegue de Workers con **Build command** vacío y **Deploy command** `npx wrangler deploy`. El archivo `wrangler.jsonc` ya define `public/` como carpeta de recursos estáticos.
5. Guarda y despliega. Para publicar cambios, haz `git push` a la rama conectada.

## Verificación

- Abre la URL de despliegue y revisa inicio, menú y una ruta inexistente (por ejemplo `/no-existe`).
- En herramientas de desarrollo del navegador, pestaña **Network**, selecciona una respuesta y confirma `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`.
- Revisa también `public/_headers` con `curl -I https://TU-DOMINIO/` y `curl -I https://TU-DOMINIO/no-existe`.
- En las herramientas de desarrollo, activa la vista de dispositivo móvil y prueba anchos de 320 px, 375 px y 430 px. Confirma que los botones se apilen y no haya desplazamiento horizontal.
- Prueba el foco con Tab, los enlaces de llamada, correo y Google Maps, y el enlace de eventos. El enlace abre WhatsApp con el mensaje solicitado.

## Activar manualmente

- Activa autenticación de dos factores (2FA) en GitHub y Cloudflare.
- En Cloudflare, activa **Always Use HTTPS** para el dominio.
- Si usas un dominio propio, configura DNSSEC.
