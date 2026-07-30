// Generates public/skills_framework_en.json from the Spanish source.
// Keys (blocks, skills) are translated so the UI shows English labels;
// role keys stay Spanish because they are used in URLs.
const fs = require('fs');
const path = require('path');

const es = require(path.join(__dirname, '../public/skills_framework.json'));

const ROLE_NAMES = {
  'Product Design': 'Product Design',
  'Vídeo y Motion': 'Video & Motion',
  'Creativo y ASO': 'Creative & ASO',
  'Design Manager': 'Design Manager',
};

const BLOCKS = {
  'Craft de interfaz': 'Interface Craft',
  'Design System': 'Design System',
  'Producto y dato': 'Product & Data',
  'IA': 'AI',
  'Narrativa y montaje': 'Narrative & Editing',
  'Post-producción técnica': 'Technical Post-Production',
  'Motion y compositing': 'Motion & Compositing',
  'Dirección de arte': 'Art Direction',
  'Creative performance y ASO': 'Creative Performance & ASO',
  'Producción y escala': 'Production & Scale',
  'Criterio y calidad': 'Judgment & Quality',
  'Sistema y operación': 'System & Operations',
  'Dato e impacto': 'Data & Impact',
  'Equipo y talento': 'Team & Talent',
  'Mercado y conocimiento': 'Market & Knowledge',
};

const SKILLS = {
  'Jerarquía visual, tipografía, color y modos light/dark': 'Visual hierarchy, typography, color and light/dark modes',
  'Patrones nativos (iOS HIG / Material) y estados: carga, vacío y error': 'Native patterns (iOS HIG / Material) and states: loading, empty and error',
  'Prototipado interactivo y motion con intención': 'Interactive prototyping and intentional motion',
  'Accesibilidad WCAG 2.2 AA': 'WCAG 2.2 AA accessibility',
  'Composición, layout y grids adaptativos': 'Composition, layout and adaptive grids',
  'Responsive y fluid design': 'Responsive and fluid design',
  'Arquitectura y taxonomía de información en pantalla': 'On-screen information architecture and taxonomy',
  'Feedback visual y affordance': 'Visual feedback and affordance',
  'Documentación e inspección técnica para handoff': 'Documentation and technical inspection for handoff',
  'Arquitectura de tokens': 'Token architecture',
  'Modelado de componentes': 'Component modeling',
  'Sistemas multimarca y gobernanza': 'Multi-brand systems and governance',
  'Documentación y única fuente de verdad': 'Documentation and single source of truth',
  'Operativa del sistema (DesignOps)': 'System operations (DesignOps)',
  'Control de deuda visual': 'Visual debt control',
  'Automatización (pipelines de tokens)': 'Automation (token pipelines)',
  'Métricas de adopción': 'Adoption metrics',
  'Patrones de alto nivel': 'High-level patterns',
  'Optimización del sistema para IA': 'System optimization for AI',
  'Definición de problemas y flujos end-to-end': 'Problem definition and end-to-end flows',
  'Estrategia de conversión y retención': 'Conversion and retention strategy',
  'Experimentación y tests A/B': 'Experimentation and A/B testing',
  'Alineación con métricas de negocio': 'Alignment with business metrics',
  'Analítica de producto': 'Product analytics',
  'Taxonomía de eventos': 'Event taxonomy',
  'Ingeniería de prompts': 'Prompt engineering',
  'Cadenas de trabajo con IA': 'AI workflow chains',
  'Control de calidad y criterio profesional': 'Quality control and professional judgment',
  'Propiedad intelectual y privacidad': 'Intellectual property and privacy',
  'Integración en el flujo de producción': 'Integration into the production workflow',
  'Personalización de modelos': 'Model customization',
  'Métricas de eficiencia': 'Efficiency metrics',
  'Diseño de experiencias con IA': 'Designing AI experiences',
  'Generación y control de consistencia visual': 'Generation and visual consistency control',
  'Guion, storyboard y continuidad': 'Script, storyboard and continuity',
  'Selección y jerarquía del material': 'Footage selection and hierarchy',
  'Ritmo y retención en formato vertical': 'Pacing and retention in vertical format',
  'Adaptación a duraciones y formatos sin perder el sentido': 'Adapting to durations and formats without losing meaning',
  'Subtitulado y legibilidad en silencio': 'Subtitling and silent readability',
  'Gestión de media y proyecto: proxies, conformado y respaldo': 'Media and project management: proxies, conform and backup',
  'Espacios de color, corrección y etalonaje': 'Color spaces, correction and grading',
  'Audio: limpieza, mezcla y sonoridad por plataforma': 'Audio: cleanup, mixing and loudness per platform',
  'Códecs, exportación y control de calidad final por destino': 'Codecs, export and final quality control per destination',
  'Derechos de uso de música, stock y material de terceros': 'Usage rights for music, stock and third-party material',
  'Animación de tipografía y gráficos con curvas y easing': 'Animating typography and graphics with curves and easing',
  'Tracking, estabilización y rotoscopia': 'Tracking, stabilization and rotoscoping',
  'Keying e integración de capas generadas o reales': 'Keying and integrating generated or live-action layers',
  'Plantillas reutilizables y versionado gráfico': 'Reusable templates and graphic versioning',
  'Concepto y territorio creativo': 'Concept and creative territory',
  'Composición y jerarquía en formatos reducidos': 'Composition and hierarchy in small formats',
  'Tipografía legible en miniatura y con impacto': 'Typography readable at thumbnail size with impact',
  'Consistencia con guidelines y coherencia entre canales': 'Consistency with guidelines and coherence across channels',
  'Retoque y tratamiento de imagen': 'Image retouching and treatment',
  'Especificaciones vigentes de App Store y Google Play': 'Current App Store and Google Play specifications',
  'Iconos y sets de screenshots con argumentario ordenado': 'Icons and screenshot sets with an ordered sales narrative',
  'Anatomía del hook y gestión de la fatiga creativa': 'Hook anatomy and creative fatigue management',
  'Lectura de un test de creatividades y relación creatividad ↔ ROAS / CPI': 'Reading a creative test and linking creative ↔ ROAS / CPI',
  'Copy en pieza y tono de mensaje': 'In-asset copy and message tone',
  'Master files y arquitectura de fichero reutilizable': 'Master files and reusable file architecture',
  'Localización a N idiomas sin rehacer la pieza': 'Localization to N languages without rebuilding the asset',
  'Automatización de exportación y generación de variantes': 'Export automation and variant generation',
  'Motion de pieza: plantillas paramétricas, vertical y subtitulado': 'Asset motion: parametric templates, vertical and subtitling',
  'Dominio del craft en su disciplina de origen': 'Craft mastery in their discipline of origin',
  'Design review y elevación del estándar': 'Design review and raising the standard',
  'Criterio técnico en las tres disciplinas': 'Technical judgment across the three disciplines',
  'Dirección de marca y coherencia de producto': 'Brand direction and product coherence',
  'Gobernanza del design system': 'Design system governance',
  'DesignOps: procesos, herramientas y handoff': 'DesignOps: processes, tools and handoff',
  'Capacidad, estimación y priorización de la demanda': 'Capacity, estimation and demand prioritization',
  'Métricas de diseño e impacto en negocio': 'Design metrics and business impact',
  'Experimentación y decisión con dato': 'Experimentation and data-driven decisions',
  'Comunicación y defensa del trabajo ante stakeholders': 'Communicating and defending work to stakeholders',
  'Evaluación de craft y calibración de niveles': 'Craft evaluation and level calibration',
  'Contratación y evaluación técnica de candidatos': 'Hiring and technical evaluation of candidates',
  'Desarrollo del equipo y plan de crecimiento': 'Team development and growth planning',
  'Vigilancia de mercado y benchmarking': 'Market watch and benchmarking',
  'Formación y transferencia de conocimiento': 'Training and knowledge transfer',
  'Actualización técnica y aprendizaje propio': 'Technical currency and self-learning',
  'Adopción de IA en el equipo': 'AI adoption in the team',
  'Gobernanza, riesgo y cumplimiento de IA': 'AI governance, risk and compliance',
  'Criterio sobre la calidad de outputs de IA': 'Judgment on AI output quality',
  'Medición del retorno de la IA': 'Measuring AI return on investment',
};

const DESCRIPTIONS = {
  'Jerarquía visual, tipografía, color y modos light/dark': 'Mastery of visual fundamentals to create clear, aesthetic and accessible interfaces: typography, color palettes and adaptability to light and dark themes.',
  'Patrones nativos (iOS HIG / Material) y estados: carga, vacío y error': 'Applying platform guidelines (iOS and Android) and handling every interface state for a smooth experience.',
  'Prototipado interactivo y motion con intención': 'Creating functional prototypes and animations that add value to the interaction, guide the user and improve usability.',
  'Accesibilidad WCAG 2.2 AA': 'Applying accessibility standards so products are usable by people of diverse abilities, meeting AA level.',
  'Composición, layout y grids adaptativos': 'Using grids (4pt/8pt) and defining breakpoints from mobile to ultrawide screens.',
  'Responsive y fluid design': 'Adjusting visual and spatial behavior through flexible layouts, fluid typography and component scaling.',
  'Arquitectura y taxonomía de información en pantalla': 'Organizing menus, navigation, hierarchy and labeling to enable intuitive scanning of the interface.',
  'Feedback visual y affordance': 'Defining visual cues, states, elevation, depth and cursors to anticipate the behavior of interactive elements.',
  'Documentación e inspección técnica para handoff': 'Specifying alignments, text limits and edge cases to ensure faithful implementation.',
  'Arquitectura de tokens': 'Structuring design variables (color, space, typography) in layers (global, semantic and component) with a clear, scalable naming convention.',
  'Modelado de componentes': 'Building modular components with variants, properties and slots to reduce maintenance debt.',
  'Sistemas multimarca y gobernanza': 'Managing themes and modes through token maps, semantic versioning, breaking changes and deprecation paths.',
  'Documentación y única fuente de verdad': 'Technical specification of components to keep design files and code libraries aligned (e.g. React, SwiftUI, Jetpack Compose).',
  'Operativa del sistema (DesignOps)': 'Defining the work, review and adoption processes for the design system across teams.',
  'Control de deuda visual': 'Periodic inspection in production to detect inconsistencies, misalignments and duplicated or detached instances.',
  'Automatización (pipelines de tokens)': 'Integrating with code repositories to export tokens automatically (JSON, CSS, Tailwind, Swift, Kotlin).',
  'Métricas de adopción': 'Measuring system usage, detach rate and delivery speed to justify its return.',
  'Patrones de alto nivel': 'Scaling basic components into page templates, complex layouts and modular flows (wizards, side panels).',
  'Optimización del sistema para IA': 'Structuring documentation and tokens so AI-assisted tools generate code consistent with the system.',
  'Definición de problemas y flujos end-to-end': 'Identifying the problem and designing the complete experience, covering edge cases and multiple channels.',
  'Estrategia de conversión y retención': 'Optimizing onboarding to reduce time-to-value and designing paywalls and upsell flows.',
  'Experimentación y tests A/B': 'Formulating hypotheses, defining the minimum detectable effect and interpreting results with statistical significance.',
  'Alineación con métricas de negocio': 'Assessing design impact on key KPIs such as conversion, churn and customer lifetime value.',
  'Analítica de producto': 'Autonomous analysis of funnels and cohorts to locate and fix drop-off.',
  'Taxonomía de eventos': 'Defining and documenting the interaction events engineering must instrument to measure product usage.',
  'Ingeniería de prompts': 'Strategic use of prompts, references and control parameters to guide generative models for interface, text, image or video.',
  'Cadenas de trabajo con IA': 'Connecting and integrating different AI tools into repeatable, scalable work sequences.',
  'Control de calidad y criterio profesional': 'Critical auditing of AI-generated output and judgment to decide when AI is not the right path.',
  'Propiedad intelectual y privacidad': 'Compliance with the legal framework, protection of sensitive data and human oversight in AI-assisted processes.',
  'Integración en el flujo de producción': 'Editing, retouching and integrating AI-generated assets into the role’s own production workflow.',
  'Personalización de modelos': 'Fine-tuning models with brand guides, tokens and proprietary libraries to align results with the design system.',
  'Métricas de eficiencia': 'Measuring AI impact on production times, variant volume and iteration speed.',
  'Diseño de experiencias con IA': 'Designing interfaces and flows where the user interacts with a model: input, waiting, trust, correction and model error.',
  'Generación y control de consistencia visual': 'Generating image and video while keeping character, style and brand consistency across pieces and series.',
  'Guion, storyboard y continuidad': 'Building the audiovisual narrative and maintaining axis coherence, continuity and rhythm between shots.',
  'Selección y jerarquía del material': 'Sifting through raw footage and deciding which material tells the story and in what order of importance.',
  'Ritmo y retención en formato vertical': 'Controlling tempo, cuts and hooks to hold attention in vertical, fast-scroll consumption.',
  'Adaptación a duraciones y formatos sin perder el sentido': 'Reversioning a piece to different durations, aspect ratios and platforms while preserving the narrative core.',
  'Subtitulado y legibilidad en silencio': 'Designing subtitles, captions and graphic support so the piece is understood without sound.',
  'Gestión de media y proyecto: proxies, conformado y respaldo': 'Organizing media, generating proxies, conforming to final resolution and backup policy.',
  'Espacios de color, corrección y etalonaje': 'Working in correct color spaces, technical correction and creating a consistent look.',
  'Audio: limpieza, mezcla y sonoridad por plataforma': 'Cleanup, mixing and loudness normalization according to each platform’s specifications.',
  'Códecs, exportación y control de calidad final por destino': 'Choosing codecs and export settings, and final verification of the piece according to its destination.',
  'Derechos de uso de música, stock y material de terceros': 'Managing music, archive and stock licenses, and traceability of the rights for each delivered piece.',
  'Animación de tipografía y gráficos con curvas y easing': 'Animating text and graphics with control of curves, easing and intentional timing.',
  'Tracking, estabilización y rotoscopia': 'Motion tracking, shot stabilization and cutting out elements over live footage.',
  'Keying e integración de capas generadas o reales': 'Background extraction and believable integration of layers from different origins, including AI-generated ones.',
  'Plantillas reutilizables y versionado gráfico': 'Building parametric templates and version control to produce variants without redoing the piece.',
  'Concepto y territorio creativo': 'Generating ideas and defining the creative territory of a campaign from a brief.',
  'Composición y jerarquía en formatos reducidos': 'Effective composition and visual hierarchy in small spaces where every element competes for attention.',
  'Tipografía legible en miniatura y con impacto': 'Typeface choice and treatment that reads at thumbnail size and sustains impact in feed and store.',
  'Consistencia con guidelines y coherencia entre canales': 'Applying brand guidelines and maintaining visual coherence across store, paid, social and web.',
  'Retoque y tratamiento de imagen': 'Retouching, compositing and image treatment to achieve a professional, consistent finish.',
  'Especificaciones vigentes de App Store y Google Play': 'Knowledge and application of current app store specifications and policies.',
  'Iconos y sets de screenshots con argumentario ordenado': 'Designing the icon and the store screenshot sequence with an ordered sales narrative.',
  'Anatomía del hook y gestión de la fatiga creativa': 'Building the first seconds of a creative and refreshing the set before performance drops.',
  'Lectura de un test de creatividades y relación creatividad ↔ ROAS / CPI': 'Interpreting creative test results and connecting visual decisions to acquisition metrics.',
  'Copy en pieza y tono de mensaje': 'Writing the copy that goes on the creative and adjusting tone to channel, market and funnel stage.',
  'Master files y arquitectura de fichero reutilizable': 'Building organized, parametric master files that allow producing variants without redoing the piece.',
  'Localización a N idiomas sin rehacer la pieza': 'Preparing the piece to adapt to multiple languages and markets without redesigning, accounting for text expansion and cultural context.',
  'Automatización de exportación y generación de variantes': 'Automating export and mass variant generation to produce at scale.',
  'Motion de pieza: plantillas paramétricas, vertical y subtitulado': 'Animating acquisition pieces through parametric templates, optimized for vertical and subtitled.',
  'Dominio del craft en su disciplina de origen': 'Maintaining their own technical level to be able to judge, correct and execute when needed. Role entry requirement: level 3 (Mastery) in their IC discipline of origin.',
  'Design review y elevación del estándar': 'Critical review of the team’s work and the ability to raise the quality bar without executing the piece.',
  'Criterio técnico en las tres disciplinas': 'Ability to diagnose product, acquisition and video problems deeply enough to decide, without being a specialist in all three.',
  'Dirección de marca y coherencia de producto': 'Guardianship of visual and brand coherence across product, acquisition and content.',
  'Gobernanza del design system': 'Directing the design system as an asset: versioning, contribution, adoption and debt.',
  'DesignOps: procesos, herramientas y handoff': 'Designing work processes, the tool stack and the handoff to product and engineering.',
  'Capacidad, estimación y priorización de la demanda': 'Sizing work, estimating effort and prioritizing incoming demand against the team’s real capacity.',
  'Métricas de diseño e impacto en negocio': 'Defining the metrics that demonstrate design value and its connection to business results.',
  'Experimentación y decisión con dato': 'Using tests and product data to make design decisions instead of deciding by opinion.',
  'Comunicación y defensa del trabajo ante stakeholders': 'Presenting and arguing for the team’s work before product, marketing, business and leadership.',
  'Evaluación de craft y calibración de niveles': 'Assessing each person’s real technical level with evidence and calibrating with other managers.',
  'Contratación y evaluación técnica de candidatos': 'Defining the profile, designing the test and technical assessment in hiring processes.',
  'Desarrollo del equipo y plan de crecimiento': 'Building individual development plans from real skill gaps.',
  'Vigilancia de mercado y benchmarking': 'Tracking competitors, references, tools and industry trends so the team does not fall behind.',
  'Formación y transferencia de conocimiento': 'Designing and delivering the team’s technical training: sessions, documentation and mentoring.',
  'Actualización técnica y aprendizaje propio': 'Self-learning discipline to keep technical judgment current in a fast-changing environment.',
  'Adopción de IA en el equipo': 'Introducing AI into the team’s workflow: what is adopted, in what order and with what support.',
  'Gobernanza, riesgo y cumplimiento de IA': 'Rules for AI use in the team: data, intellectual property, licenses and human oversight.',
  'Criterio sobre la calidad de outputs de IA': 'Ability to judge when a generated result is publishable and where a person must intervene.',
  'Medición del retorno de la IA': 'Measuring AI’s real effect on team capacity, cost and quality.',
};

const OPTIONS = {
  'Acabo de empezar con esto. Sigo guías y referencias muy de cerca, y mi supervisor revisa casi cada paso.':
    'I have just started with this. I follow guides and references very closely, and my supervisor reviews almost every step.',
  'Tengo autonomía completa en esto. Sé cómo hacerlo y lo entrego de forma fiable, aunque a veces me encuentro casos que no había visto.':
    'I have full autonomy in this. I know how to do it and deliver reliably, although I sometimes run into cases I had not seen before.',
  'Soy referente en mi equipo en esto. Otros me consultan, defino los estándares y detecto problemas no obvios.':
    'I am the go-to person on my team for this. Others consult me, I define the standards and I detect non-obvious problems.',
  'Defino la estrategia de esto en la compañía. Mi criterio orienta decisiones más allá de mi área.':
    'I define the strategy for this in the company. My judgment guides decisions beyond my area.',
};

const LEVEL_NAMES = { '1': 'Learning', '2': 'Adoption', '3': 'Mastery', '4': 'Legacy' };

function tSkill(name) {
  if (!SKILLS[name]) { console.warn('MISSING SKILL:', name); return name; }
  return SKILLS[name];
}
function tBlock(name) {
  if (!BLOCKS[name]) { console.warn('MISSING BLOCK:', name); return name; }
  return BLOCKS[name];
}
function tDesc(skillName, desc) {
  if (!DESCRIPTIONS[skillName]) { console.warn('MISSING DESC:', skillName); return desc; }
  return DESCRIPTIONS[skillName];
}
function tQuestion(q) {
  const single = q.match(/^Describe tu nivel actual en: (.+)$/s);
  if (single) return `Describe your current level in: ${tSkill(single[1])}`;
  const cross = q.match(/^En un proyecto complejo de (.+?), tendrías que demostrar habilidad en (.+)\. ¿Cómo te desempeñarías\?$/s);
  if (cross) {
    // Skill list is comma-separated but skill names contain commas;
    // rebuild by matching known skill names greedily.
    const skillsPart = cross[2];
    const found = [];
    let rest = skillsPart;
    while (rest.length) {
      const match = Object.keys(SKILLS).find(s => rest.startsWith(s));
      if (!match) { console.warn('UNPARSED SKILL LIST:', rest.slice(0, 60)); found.push(rest); break; }
      found.push(SKILLS[match]);
      rest = rest.slice(match.length).replace(/^, /, '');
    }
    // Block name in template is lowercased Spanish; find real block by case-insensitive match
    const blockKey = Object.keys(BLOCKS).find(b => b.toLowerCase() === cross[1].toLowerCase());
    const blockEN = blockKey ? BLOCKS[blockKey] : cross[1];
    return `In a complex ${blockEN} project, you would need to demonstrate skill in ${found.join(', ')}. How would you perform?`;
  }
  console.warn('UNMATCHED QUESTION:', q.slice(0, 60));
  return q;
}

const en = { ...es, roles: {} };
for (const [roleKey, role] of Object.entries(es.roles)) {
  const blocks = {};
  for (const [bName, bl] of Object.entries(role.blocks)) {
    const skills = {};
    for (const [sName, sk] of Object.entries(bl.skills)) {
      skills[tSkill(sName)] = { ...sk, description: tDesc(sName, sk.description) };
    }
    blocks[tBlock(bName)] = { ...bl, skills };
  }
  const questions = role.questions.map(q => ({
    ...q,
    block_id: tBlock(q.block_id),
    skill_id: q.skill_id ? tSkill(q.skill_id) : q.skill_id,
    question: tQuestion(q.question),
    options: q.options.map(o => ({ ...o, label: OPTIONS[o.label] || (console.warn('MISSING OPT'), o.label) })),
  }));
  const aggregation_rule = { ...role.aggregation_rule, level_names: LEVEL_NAMES };
  en.roles[roleKey] = { ...role, name: ROLE_NAMES[roleKey] || role.name, blocks, questions, aggregation_rule };
}

fs.writeFileSync(path.join(__dirname, '../public/skills_framework_en.json'), JSON.stringify(en, null, 2));
console.log('Written skills_framework_en.json');
