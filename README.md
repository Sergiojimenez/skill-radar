# Skill Radar

Herramienta de autoevaluación de hard skills para perfiles creativos. Responde preguntas de situación sobre tu día a día y obtén al instante un mapa visual de tu posición por bloque de competencias.

**Live**: https://skill-radar-gamma.vercel.app

## Características

- **4 roles**: Product Design, Vídeo y Motion, Creativo y ASO, Design Manager — 15 bloques, 82 skills, 118 preguntas.
- **Quiz de situación**: cada respuesta mapea a un nivel de madurez (Aprendizaje / Adopción / Maestría / Legacy), con preguntas cross-skill.
- **Spider chart animado**: radar SVG custom con animación de trazo, un eje por bloque.
- **Desglose por bloque**: vista expandible con nivel por skill; nivel global vía agregación por mayoría configurable.
- **Export de informe**: PNG descargable con resumen de puntuaciones para seguir tu evolución.
- **Editor de preguntas** (`/admin`): edita o elimina preguntas por rol; los cambios persisten en localStorage por idioma.
- **i18n**: versión completa en español e inglés (UI + contenido), toggle en vivo, preferencia persistida.
- **Dark mode**: theming completo light/dark con CSS custom properties, preferencia persistida.

## Stack

Next.js 14 (App Router) + TypeScript + Tailwind CSS. Sin backend ni base de datos — todo client-side, sesiones efímeras. El contenido vive en JSON.

## Arquitectura

```
public/skills_framework.json      # Contenido en español (fuente de verdad)
public/skills_framework_en.json   # Contenido en inglés (generado)
scripts/translate_framework.js    # Regenera el framework EN desde ES
lib/types.ts                      # Modelo de datos compartido
lib/scoring.ts                    # Motor puro de scoring/agregación
lib/i18n.ts                       # Traducciones de strings de UI
lib/context.tsx                   # Contexto idioma + tema (localStorage)
components/                       # Quiz, spider chart, resultados, editor
```

### Modelo de contenido

`roles > blocks > skills > 4 niveles de madurez`, más `aggregation_rule` por rol (umbrales de mayoría + nombres de nivel). El motor es agnóstico del contenido: añade un quinto rol al JSON y aparece en toda la app automáticamente.

### Actualizar contenido

Edita `public/skills_framework.json` y regenera la versión inglesa:

```bash
node scripts/translate_framework.js
```

Las cadenas nuevas se reportan como avisos `MISSING` — añádelas a los diccionarios del script.

## Desarrollo

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # build de producción
```

Deploy en Vercel (`vercel --prod`).
