# Skill Radar

Herramienta de autoevaluación de hard skills para perfiles creativos. Responde preguntas de situación sobre tu día a día y obtén al instante un mapa visual de tu posición por bloque de competencias.

**Live**: https://skill-radar-gamma.vercel.app  
**GitHub**: https://github.com/Sergiojimenez/skill-radar

## 🎯 Qué es

Skill Radar es una plataforma agnóstica diseñada para ayudarte a mapear tu nivel en hard skills técnicas y creativas. A través de un quiz interactivo basado en escenarios reales, visualizas tu posicionamiento en un spider chart y descargas un informe PDF para seguir tu evolución a lo largo del tiempo.

**Para quién**: Product Designers, Editores de Vídeo, Directores Creativos, Design Managers.

## ✨ Características principales

- **4 roles profesionales**: Product Design, Vídeo y Motion, Creativo y ASO, Design Manager — 15 bloques, 82 skills, 118 preguntas.
- **Quiz de situación**: cada respuesta mapea a un nivel de madurez (Aprendizaje / Adopción / Maestría / Legacy), con preguntas que cruzan múltiples skills.
- **Spider chart animado**: radar SVG custom que se dibuja con animación de trazo, un eje por bloque competencial.
- **Desglose por bloque**: vista expandible que muestra el nivel de cada skill; nivel global calculado vía agregación por mayoría (configurable).
- **Export de informe**: PNG descargable con gráficos, resumen de puntuaciones y detalles por skill — ideal para guardar y comparar evolución.
- **Editor de preguntas** (`/admin`): edita o elimina preguntas por rol; cambios persisten en localStorage por idioma, sin backend.
- **i18n bilingüe**: versión completa en español e inglés (UI + contenido), toggle en vivo, preferencias persistidas.
- **Dark mode**: theming completo light/dark con CSS custom properties, persiste en preferencias del usuario.

## 🛠 Stack

**Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS  
**Datos**: JSON estático, agnóstico de estructura (roles → bloques → skills → niveles)  
**Scoring**: Motor puro de agregación por mayoría configurable  
**Visualización**: SVG custom, CSS animations  
**Sin backend**: todo client-side, sesiones efímeras, localStorage para preferencias y ediciones

## 🚀 Cómo usar

### Para el usuario final

1. Dirígete a https://skill-radar-gamma.vercel.app
2. Selecciona tu rol profesional
3. Responde ~38 preguntas basadas en escenarios reales de tu día a día
4. Visualiza tu spider chart con animación y desglose detallado por competencia
5. Descarga el informe PNG para guardar y comparar tu evolución

### En el navegador

- **Cambiar idioma**: botón "🇬🇧 EN" / "🇪🇸 ES" (arriba a la derecha)
- **Cambiar tema**: botón "☀️ Light" / "🌙 Dark" (arriba a la derecha)
- **Editar preguntas**: `/admin` — editables por rol sin backend

## 📐 Arquitectura

```
skill-radar/
├── public/
│   ├── skills_framework.json       # Contenido en español (fuente de verdad)
│   └── skills_framework_en.json    # Contenido en inglés (generado)
├── scripts/
│   └── translate_framework.js      # Regenera framework EN desde ES
├── lib/
│   ├── types.ts                    # Tipos TypeScript (SkillsFramework, Role, etc.)
│   ├── scoring.ts                  # Motor puro: agregación por mayoría
│   ├── i18n.ts                     # Traducciones UI (ES/EN)
│   ├── context.tsx                 # Context: idioma + tema (localStorage)
│   ├── framework.ts                # Cargador agnóstico de framework
│   └── useFramework.ts             # Hook para acceder framework reactivamente
├── components/
│   ├── RoleSelector.tsx            # Página inicial + selección de rol
│   ├── RoleSelectorContent.tsx      # Wrapper reactivo (maneja remount en cambios de idioma)
│   ├── QuizFlow.tsx                # Flujo de preguntas + navegación
│   ├── QuestionCard.tsx            # Tarjeta con opciones de respuesta
│   ├── ResultView.tsx              # Vista de resultados + desglose
│   ├── SpiderChart.tsx             # SVG spider chart con animaciones
│   ├── ProgressBar.tsx             # Barra de progreso del quiz
│   ├── PDFExporter.tsx             # Export a PNG (canvas-based)
│   ├── LanguageThemeToggle.tsx      # Botones de idioma + tema
│   ├── HomeClient.tsx              # Wrapper client para AppProvider
│   └── Providers.tsx               # Global app providers
├── app/
│   ├── page.tsx                    # Ruta raíz (/)
│   ├── layout.tsx                  # Layout global + CSS vars
│   ├── quiz/[role]/page.tsx        # Quiz para rol específico
│   ├── resultado/page.tsx          # Página de resultados
│   └── admin/page.tsx              # Editor de preguntas
└── package.json
```

### Modelo de contenido

**Estructura JSON agnóstica**:
```
roles: {
  "Product Design": {
    name: "Product Design",
    blocks: {
      "Craft de interfaz": {
        skills: {
          "Jerarquía visual...": {
            description: "...",
            levels: ["...", "...", "...", "..."]
          }
        }
      }
    },
    questions: [...],
    aggregation_rule: { type, threshold, level_names }
  }
}
```

El motor es agnóstico: si añades un 5º rol al JSON, aparece automáticamente en toda la app.

## 🔧 Desarrollo local

### Setup

```bash
npm install
npm run dev
```

Abre http://localhost:3000

### Build y Deploy

```bash
npm run build          # Build a producción
vercel --prod          # Deploy a Vercel (si tienes acceso configurado)
```

### Actualizar contenido

Edita `public/skills_framework.json` (tu fuente de verdad en español) y regenera inglés:

```bash
node scripts/translate_framework.js
```

El script reporta avisos `MISSING` para strings nuevas — añádelos a los diccionarios en el script.

### Estructura de idioma

- **Framework**: `lib/framework.ts` carga `skills_framework.json` (ES) o `skills_framework_en.json` (EN)
- **UI strings**: `lib/i18n.ts` contiene traducciones de botones, etiquetas, mensajes
- **localStorage**: idioma y tema persistidos con clave `lang` y `theme`
- **Admin**: ediciones guardadas como `questions_{roleId}_{lang}` — no se mezclan entre idiomas

### Animaciones

- **Spider chart**: stroke-dasharray se anima del 100% → 0% en 1.2s (dibuja polygon); vértices fade in con stagger
- **Quiz**: fade de preguntas (500ms), pulso en selección (400ms), checkmark scale (200ms delay)
- **Background**: partículas drifting con timing estaggered, gradiente animado

## 📦 Características técnicas

- **TypeScript strict**: tipos completos sin `any`
- **No backend**: localStorage para preferencias + ediciones admin
- **Scoring puro**: funciones sin estado, fácil de testear
- **i18n reactivo**: cambio de idioma remonta componentes con `key={`${lang}-selector`}`
- **Dark mode**: CSS vars (`--bg`, `--text`, `--accent`, etc.) aplicadas a todo
- **Responsive**: funciona en móvil/tablet/desktop

## 📄 Licencia

MIT — usa libremente para tu organización o como base para tu herramienta.
