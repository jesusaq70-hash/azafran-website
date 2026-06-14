# Azafrán — Spanish Culinary Experience

Sitio web completo, bilingüe (Español/Inglés), construido con Next.js 14 (App Router), React, Tailwind CSS y shadcn/ui. Listo para producción y despliegue en Vercel o cualquier hosting compatible con Next.js.

## Contenido

- **Home** — hero, historia, servicios, vista previa de sabores, galería, CTA
- **Services** — resumen de servicios y proceso de trabajo
- **Live Paella Experience** — experiencia en vivo, qué incluye, ideal para
- **Paella To-Go** — 4 paellas (Valenciana, Marisco, Mixta, Personalizada)
- **Spanish Flavors** — tapas y maridajes
- **Premium Add-ons** — extras (sangría, postres, decoración, staff, etc.)
- **Quote Form** — formulario de cotización (WhatsApp + email vía Resend)
- **Contact** — datos de contacto + FAQ
- **Chatbot "Ask Azafrán"** — conectado a la API de Claude (Anthropic)
- **Botón flotante de WhatsApp**
- SEO básico: metadata por página, JSON-LD, sitemap.xml, robots.txt
- Responsive y accesible (labels, aria, focus visible)

---

## 1. Instalación

```bash
npm install
```

## 2. Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores:

```bash
cp .env.example .env.local
```

| Variable | Descripción | Requerida |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | URL final del sitio (para SEO, sitemap, canonical URLs) | Sí |
| `ANTHROPIC_API_KEY` | API key de Anthropic para el chatbot "Ask Azafrán" | Para el chatbot |
| `RESEND_API_KEY` | API key de Resend para enviar emails del formulario de cotización | Para emails |
| `QUOTE_TO_EMAIL` | Email que recibe las solicitudes de cotización | No (default: hello@azafranexperience.com) |
| `QUOTE_FROM_EMAIL` | Email "de" para los correos salientes | No (default: onboarding@resend.dev) |

**El sitio funciona sin estas keys** — el formulario de cotización seguirá funcionando vía WhatsApp, y se mostrará un fallback si el chatbot no está configurado (mensaje de error amigable invitando a usar WhatsApp).

### Cómo obtener las API keys

- **Anthropic (chatbot)**: crea una cuenta en [console.anthropic.com](https://console.anthropic.com/settings/keys) y genera una API key. El chatbot usa el modelo `claude-haiku-4-5` — rápido y de bajo costo, ideal para preguntas frecuentes.
- **Resend (emails)**: crea una cuenta en [resend.com](https://resend.com/api-keys), genera una API key, y verifica tu dominio (o usa `onboarding@resend.dev` para pruebas).

## 3. Desarrollo local

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) — te redirigirá automáticamente a `/en` o `/es`.

## 4. Build de producción

```bash
npm run build
npm run start
```

---

## Reemplazar imágenes

Todas las imágenes son placeholders elegantes de Unsplash, centralizados en `lib/images.ts`. Para usar fotos reales:

1. Coloca tus imágenes en `/public/images/` (ej. `/public/images/paella-valenciana.jpg`)
2. En `lib/images.ts`, reemplaza el `src` correspondiente por la ruta local: `"/images/paella-valenciana.jpg"`
3. Actualiza el `alt` con una descripción real de la imagen

No se necesitan más cambios — todas las páginas usan estas referencias centralizadas.

## Editar contenido / textos

Todo el contenido bilingüe vive en:
- `messages/en.json` — inglés
- `messages/es.json` — español

Cada clave corresponde a un texto específico del sitio (hero, servicios, FAQ, etc.). Edita ambos archivos para mantener la paridad entre idiomas.

## Editar información del negocio

`lib/site-config.ts` contiene:
- Número de WhatsApp
- Email
- Instagram
- Ubicación y área de servicio
- Navegación del sitio

## Personalizar marca / colores

`tailwind.config.ts` define la paleta de marca:
- `charcoal` (#111111), `ember` (#E85D04), `saffron` (#D4A017), `ivory` (#F8F5F0), `warm-gray` (#2B2B2B)

Tipografías: Cormorant Garamond (display) + Inter (body), vía `next/font/google` en `app/[locale]/layout.tsx`.

---

## Despliegue en Vercel

1. Sube el proyecto a un repositorio de GitHub/GitLab/Bitbucket
2. Importa el repositorio en [vercel.com/new](https://vercel.com/new)
3. Agrega las variables de entorno (Settings → Environment Variables)
4. Deploy — Vercel detecta Next.js automáticamente

### Antes de publicar

- [ ] Actualiza `NEXT_PUBLIC_APP_URL` y `siteConfig.url` (en `lib/site-config.ts`) con tu dominio real
- [ ] Actualiza `public/robots.txt` con tu dominio real
- [ ] Reemplaza `public/og-image.jpg` con una imagen de marca de 1200x630px (incluido un placeholder generado)
- [ ] Verifica el número de WhatsApp y email en `lib/site-config.ts`
- [ ] Agrega tus API keys de Anthropic y Resend para activar el chatbot y los emails

---

## Próximas mejoras sugeridas (rápidas y de bajo costo)

- **Imágenes reales**: sustituir Unsplash por fotografía propia de los platos y eventos — el mayor impacto visual posible.
- **Rate limiting persistente**: el rate limiter actual es en memoria (válido para tráfico bajo/medio). Para más tráfico, migrar a Upstash Redis (`@upstash/ratelimit`) — gratis hasta cierto volumen.
- **Analytics**: agregar Vercel Analytics o Plausible para medir tráfico por página y conversión del formulario de cotización.
- **Calendario de disponibilidad**: integrar un calendario simple (ej. Cal.com embed) en la página de cotización para mostrar fechas disponibles en tiempo real.
