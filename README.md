# Skill Radar

Herramienta web agnóstica de evaluación de hard skills. Roles → preguntas de situación → spider chart visual → PDF de resultado.

## Características

- **4 Roles**: Product Design, Vídeo y Motion, Creativo y ASO, Design Manager
- **118 Preguntas**: De situación basadas en descriptores de 4 niveles de madurez
- **Spider Chart**: SVG custom con animación en resultado
- **Scoring agnóstico**: Motor puro sin hardcoding
- **JSON editable**: `public/skills_framework.json` — roles, bloques, skills, preguntas
- **UI rompedora**: Gradientes, asimetría, dark mode, transiciones

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- SVG nativo (spider chart)
- Client-side (efímero, sin backend)

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estructura

```
app/                      # Pages: home, quiz/[role], resultado, admin
components/               # Componentes: RoleSelector, QuizFlow, ResultView, SpiderChart
lib/                      # Motor: types, scoring, framework loader
public/skills_framework.json  # Contenido (roles/skills/preguntas)
```

## Próximas fases

- Editor admin con CRUD (actualmente placeholder)
- Deploy Vercel + GitHub
