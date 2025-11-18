# 🚀 AstroBuild.tips

Un blog moderno construido con Astro 5, que combina contenido estático con componentes interactivos de React, Vue y Svelte. Este proyecto demuestra la arquitectura de islas de Astro y las mejores prácticas de desarrollo web moderno.

## ✨ Características

- 🎨 **Tailwind CSS v4** - Estilos modernos con el último release de Tailwind
- 📝 **Content Collections** - Sistema de contenido tipado y organizado
- 🔧 **MDX Support** - Markdown con superpoderes de JSX
- ⚛️ **Multi-Framework** - React, Vue y Svelte trabajando juntos
- 🎯 **Arquitectura de Islas** - JavaScript solo donde lo necesitas
- 📱 **Responsive Design** - Adaptado a todos los dispositivos
- 🔍 **SEO Optimizado** - Sitemap y RSS feed incluidos
- ⚡ **Ultra Rápido** - Generación estática con Astro

## 🛠️ Stack Tecnológico

- **Framework:** Astro 5.15.4
- **Estilos:** Tailwind CSS 4.1.17 (vía @tailwindcss/vite)
- **UI Frameworks:** 
  - React 19.2.0
  - Vue 3.5.13
  - Svelte 5.43.8
- **Content:** Content Collections + MDX
- **Formateo:** Prettier con prettier-plugin-astro
- **Build Tool:** Vite

## 📁 Estructura del Proyecto

```text
/
├── public/                    # Assets estáticos
├── src/
│   ├── assets/               # Imágenes y assets optimizados
│   ├── components/           # Componentes reutilizables
│   │   ├── Card.astro       # Tarjeta de post
│   │   ├── Header.astro     # Header con gradiente
│   │   ├── Hero.astro       # Sección hero
│   │   ├── Headertop.tsx    # Navegación (React)
│   │   ├── Footer.vue       # Footer (Vue)
│   │   ├── Social.svelte    # Links sociales (Svelte)
│   │   └── BaseHead.astro   # Meta tags SEO
│   ├── content/             # Content Collections
│   │   ├── config.ts        # Schema de contenido
│   │   └── tips/            # Posts del blog
│   │       ├── hello-astro.md
│   │       ├── hello-javascript.md
│   │       └── hello-word.md
│   ├── layouts/             # Plantillas de página
│   │   ├── Layout.astro     # Layout principal
│   │   └── Base.astro       # Layout alternativo
│   ├── pages/               # Rutas del sitio
│   │   ├── index.astro      # Página principal
│   │   ├── about.md         # Página sobre mí
│   │   ├── 404.astro        # Página de error
│   │   ├── rss.xml.js       # Feed RSS
│   │   └── posts/
│   │       ├── index.astro  # Listado de posts
│   │       └── [slug].astro # Ruta dinámica de posts
│   └── styles/
│       └── global.css       # Estilos globales
├── astro.config.mjs         # Configuración de Astro
├── tsconfig.json            # Configuración TypeScript
└── package.json
```

## 🧞 Comandos

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando                   | Acción                                              |
| :------------------------ | :-------------------------------------------------- |
| `npm install`             | Instala las dependencias                            |
| `npm run dev`             | Inicia servidor de desarrollo en `localhost:4321`   |
| `npm run build`           | Compila el sitio para producción en `./dist/`       |
| `npm run preview`         | Previsualiza tu build localmente antes de desplegar |
| `npm run format`          | Formatea el código con Prettier                     |

## 🚀 Inicio Rápido

1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/carla87571/astrobuild.tips.git
   cd astrobuild.tips
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador:**
   ```
   http://localhost:4321
   ```

## 📝 Crear un Nuevo Post

1. Crea un archivo `.md` o `.mdx` en `src/content/tips/`:

```markdown
---
title: "Mi Nuevo Post"
description: "Descripción del post"
pubDate: 2024-11-18
tags: ["astro", "web"]
---

# Contenido del post

Tu contenido aquí...
```

2. El post aparecerá automáticamente en la página principal y tendrá su propia ruta en `/posts/[nombre-archivo]`

## 🎨 Arquitectura de Componentes

### Componentes Astro (`.astro`)
- HTML estático por defecto
- Zero JavaScript en el cliente
- Perfectos para contenido estático

### Componentes Interactivos
- **React (Headertop.tsx):** Menú de navegación con Headless UI
- **Vue (Footer.vue):** Footer responsive
- **Svelte (Social.svelte):** Enlaces sociales

### Directivas de Hidratación
```astro
<Headertop client:load />    <!-- Carga inmediatamente -->
<Footer client:idle />        <!-- Carga cuando el navegador está inactivo -->
<Social client:visible />     <!-- Carga cuando es visible -->
```

## 🔧 Content Collections

El proyecto usa Content Collections para gestionar los posts del blog:

```typescript
// src/content/config.ts
const tipsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()),
  }),
});
```

Ventajas:
- ✅ Validación de tipos en tiempo de build
- ✅ Autocompletado en el editor
- ✅ Errores detectados antes de desplegar

## 📦 Build para Producción

```bash
npm run build
```

Esto genera:
- Archivos HTML estáticos optimizados
- JavaScript minificado y con tree-shaking
- CSS optimizado con Tailwind
- Sitemap automático (`sitemap-index.xml`)
- Feed RSS (`rss.xml`)

El resultado estará en la carpeta `dist/` listo para desplegar.

## 🌐 Deploy

El sitio puede desplegarse en cualquier plataforma que soporte sitios estáticos:

- **Netlify:** Conecta tu repo y despliega automáticamente
- **Vercel:** Deploy con un click
- **GitHub Pages:** Hosting gratuito
- **Cloudflare Pages:** Edge deployment

## 📚 Recursos

- [Documentación de Astro](https://docs.astro.build)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Content Collections Guide](https://docs.astro.build/en/guides/content-collections/)
- [Astro Discord](https://astro.build/chat)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'feat: add amazing feature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👨‍💻 Autor

**Carla** - [@carla87571](https://github.com/carla87571)

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub
