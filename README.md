# Ximena Gimenez · Portfolio Operativo Estratégico

Portfolio profesional de operaciones — diseño editorial minimalista, español estratégico, mobile-first.

---

## Estructura de archivos

```
portfolio/
├── index.html        ← Página principal (abrir aquí)
├── styles.css        ← Sistema de diseño completo
├── script.js         ← Interacciones y animaciones
├── README.md         ← Este archivo
└── assets/           ← Imágenes y recursos (opcional)
```

---

## Abrir localmente en celular (Android/iPhone)

### Opción A — Desde el celular directamente
1. Descargar el ZIP y descomprimirlo
2. Abrir el administrador de archivos del celular
3. Navegar hasta la carpeta descomprimida
4. Tocar `index.html`
5. El celular preguntará con qué app abrirlo → elegir **Chrome** o **Firefox**

### Opción B — Desde la computadora al celular (red local)
1. Tener Python instalado en la PC
2. Abrir terminal en la carpeta del portfolio
3. Ejecutar: `python -m http.server 8080`
4. En el celular (misma red WiFi), abrir: `http://[IP-de-tu-PC]:8080`
5. Para saber tu IP: `ipconfig` (Windows) o `ifconfig` (Mac/Linux)

---

## Subir a GitHub Pages (gratis, URL pública)

1. Crear cuenta en [github.com](https://github.com) si no tenés
2. Crear nuevo repositorio público llamado `portfolio`
3. Subir todos los archivos al repositorio
4. Ir a **Settings → Pages**
5. En "Branch" seleccionar `main` → carpeta `/ (root)`
6. Guardar → esperar 2 minutos
7. Tu URL será: `https://[tu-usuario].github.io/portfolio`

### Con GitHub Desktop (más fácil sin terminal):
1. Descargar [GitHub Desktop](https://desktop.github.com)
2. File → New Repository → nombrar `portfolio`
3. Copiar los archivos a la carpeta del repo
4. Commit → Push
5. Activar Pages en Settings del repo (web)

---

## Publicar en Netlify (gratis, 1 minuto)

### Opción más rápida — Drag & Drop:
1. Ir a [netlify.com/drop](https://app.netlify.com/drop)
2. Arrastrar la carpeta del portfolio al área indicada
3. Netlify genera una URL automáticamente tipo `amazing-name-123.netlify.app`
4. Podés personalizar la URL en Settings → Domain management

### Con cuenta Netlify (para actualizaciones):
1. Crear cuenta gratuita en [netlify.com](https://netlify.com)
2. "Add new site" → "Deploy manually"
3. Arrastrar la carpeta → deploy instantáneo
4. Para actualizar: volver a arrastrar la carpeta

---

## Publicar en Vercel (alternativa gratuita)

1. Crear cuenta en [vercel.com](https://vercel.com) con GitHub
2. "New Project" → importar el repositorio de GitHub
3. Deploy automático — URL tipo `portfolio-xi.vercel.app`
4. Cada push a GitHub actualiza el sitio automáticamente

---

## Personalización rápida

### Cambiar colores (en styles.css, líneas 1-30):
```css
:root {
  --paper:  #F5F1EB;   /* fondo principal */
  --sage:   #6F7A67;   /* acento verde */
  --bronze: #B79B6C;   /* acento dorado */
  --ink:    #2A2623;   /* texto principal */
}
```

### Agregar foto de perfil:
En `index.html`, dentro del `#hero`, agregar después de `.hero-cta`:
```html
<img src="assets/foto.jpg" alt="Ximena Gimenez"
     style="width:80px;height:80px;border-radius:50%;object-fit:cover;margin-top:24px;border:2px solid var(--sand)">
```

### Agregar link de contacto/LinkedIn:
Reemplazar el botón outline en el hero:
```html
<a href="https://linkedin.com/in/tu-perfil" class="btn-outline" target="_blank">
  LinkedIn →
</a>
```

### Agregar email de contacto en el footer:
Al final del footer, antes del `</footer>`:
```html
<div style="text-align:center;padding:24px;font-family:var(--font-mono);font-size:11px;color:var(--neutral)">
  <a href="mailto:tu@email.com" style="color:var(--bronze)">tu@email.com</a>
</div>
```

---

## Optimización para móvil — checklist

- [x] Viewport meta tag configurado
- [x] Fuentes con preconnect para carga rápida
- [x] Layout responsive con breakpoints 900px y 480px
- [x] Nav simplificada en móvil (links ocultos)
- [x] Hero panel oculto en móvil
- [x] Grids colapsados a 1 columna en móvil
- [x] Touch targets mínimo 44px
- [x] prefers-reduced-motion respetado
- [x] Sin dependencias de JavaScript crítico (funciona sin JS)

---

## Tecnologías usadas

- HTML5 semántico
- CSS3 puro (sin frameworks)
- JavaScript vanilla (sin dependencias)
- Google Fonts (Cormorant Garamond, Outfit, JetBrains Mono)
- IntersectionObserver API para animaciones

**Sin:** React, Vue, Bootstrap, jQuery, npm, build tools.
Abre directamente desde el sistema de archivos.

---

*Portfolio construido con datos operativos reales · OSLOD 2021–2023 · Ximena Gimenez 2024*
