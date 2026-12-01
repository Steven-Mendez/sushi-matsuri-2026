# Sushi Matsuri 2026

Landing del evento (ficticio) Sushi Matsuri 2026. Hecha con [Astro](https://astro.build) y Tailwind CSS, desplegada en Vercel: <https://sushi-matsuri-2026.vercel.app>

## Requisitos

- Node 26.x
- pnpm

## Comandos

| Comando             | Acción                                     |
| :------------------ | :----------------------------------------- |
| `pnpm install`      | Instala dependencias y los hooks de git    |
| `pnpm dev`          | Servidor de desarrollo en `localhost:4321` |
| `pnpm build`        | Genera el sitio en `./dist/`               |
| `pnpm preview`      | Sirve el build localmente                  |
| `pnpm check`        | Chequeo de tipos (`astro check`)           |
| `pnpm format`       | Formatea el código con Prettier            |
| `pnpm format:check` | Verifica el formato sin modificar archivos |

## Estructura

```text
src/
├── assets/            Imágenes optimizadas con astro:assets
├── components/        Componentes de las secciones
├── content/           Datos de las colecciones de contenido
├── content.config.ts  Definición de las colecciones
├── i18n/              Idiomas y textos de la interfaz
├── layouts/           BaseLayout (head, SEO, hreflang)
├── pages/             Rutas: / (japonés), /es/ (español), 404, robots.txt
└── styles/            global.css (Tailwind)
```

## Idiomas

Japonés es el idioma principal (`/`) y español el secundario (`/es/`). Para sumar otro: agregarlo en `astro.config.mjs` (en `i18n` y en el sitemap) y en `src/i18n/ui.ts`, y crear `src/pages/<idioma>/index.astro`.

## Flujo de trabajo

- **Git flow**: el trabajo va en ramas `feature/*` desde `develop`, que se fusionan con `--no-ff` y sin pull requests.
- **Deploy**: cada push a `main` despliega en Vercel. Para desplegar, fusionar `develop` en `main`.
- **Conventional Commits**: obligatorio; un hook (`commit-msg`) rechaza los mensajes que no cumplen.
- **Pre-commit**: corre `pnpm format:check` y `pnpm check`.
