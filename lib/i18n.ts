export type Language = 'es' | 'en';

export const translations = {
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.quiz': 'Quiz',
    'nav.admin': 'Editor',

    // Home page
    'home.eyebrow': 'Autoevaluación de Hard Skills',
    'home.headline.part1': 'Descubre dónde',
    'home.headline.part2': 'destacas',
    'home.subtitle': 'Responde preguntas sobre tu día a día. Visualiza exactamente tu posición en cada bloque de competencias y obtén un mapa claro de crecimiento.',
    'home.cta.start': 'Comenzar ahora',
    'home.cta.roles': 'Ver todos los roles',
    'home.trust': 'Evaluación completa en ~5 minutos • Resultados instantáneos',
    'home.roles.title': 'Elige tu rol',
    'home.roles.subtitle': 'Evaluación completa de competencias',
    'home.roles.blocks': 'Bloques',
    'home.roles.skills': 'Skills',
    'home.roles.questions': 'Preguntas',
    'home.roles.cta': 'Empezar evaluación',
    'home.footer.credit': 'Basado en Career Path 2026 — framework agnóstico',
    'home.footer.editor': 'Editor',

    // Quiz page
    'quiz.block': 'Bloque',
    'quiz.cross-skill': 'Involucra múltiples skills',
    'quiz.evaluating': 'Evaluando',
    'quiz.prev': '← Anterior',
    'quiz.answered': 'respondidas',
    'quiz.of': 'de',
    'quiz.loading': 'Cargando cuestionario...',

    // Common
    'common.error': 'Error',
    'common.back-home': 'Volver al inicio',
    'common.load-error': 'No se pudo cargar el contenido. Intenta recargar.',
    'common.role-not-found': 'Rol no encontrado',
    'common.role-missing': 'El rol que buscas no existe.',

    // Levels
    'level.aprendizaje': 'Aprendizaje',
    'level.adopcion': 'Adopción',
    'level.maestria': 'Maestría',
    'level.legacy': 'Legacy',

    // Results page
    'results.header': 'Tu evaluación de hard skills',
    'results.overall': 'Tu nivel general',
    'results.profile': 'Tu perfil refleja dominio en distintas áreas. Explora el desglose por bloque para identificar fortalezas y oportunidades de crecimiento.',
    'results.download': '↓ Descargar resultado',
    'results.another': 'Otra evaluación',
    'results.breakdown': 'Desglose por bloque',
    'results.level': 'Nivel',
    'results.loading': 'Cargando resultado...',
    'results.no-result': 'No hay resultado. Completa el quiz primero.',

    // Admin page
    'admin.title': 'Editor de Preguntas',
    'admin.subtitle': 'Edita preguntas y opciones. Los cambios se guardan en localStorage.',
    'admin.select-role': 'Selecciona rol',
    'admin.placeholder': '-- Elige rol --',
    'admin.save': '💾 Guardar cambios',
    'admin.reset': '↺ Restaurar predeterminado',
    'admin.questions': 'preguntas',
    'admin.modified': '(modificado)',
    'admin.edit': '✏️ Editar',
    'admin.delete': '🗑️ Eliminar',
    'admin.modal-title': 'Editar pregunta',
    'admin.question-text': 'Texto pregunta',
    'admin.options': 'Opciones respuesta',
    'admin.option': 'Opción',
    'admin.cancel': '✕ Cancelar',
    'admin.back': '← Volver al inicio',
    'admin.confirm-reset': '¿Restaurar preguntas originales? Se perderán los cambios.',
    'admin.confirm-delete': '¿Eliminar pregunta?',
    'admin.level': 'Nivel',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.quiz': 'Quiz',
    'nav.admin': 'Editor',

    // Home page
    'home.eyebrow': 'Hard Skills Self-Assessment',
    'home.headline.part1': 'Discover where you',
    'home.headline.part2': 'stand out',
    'home.subtitle': 'Answer questions about your daily work. Visualize your exact position across competency blocks and get a clear growth map.',
    'home.cta.start': 'Start now',
    'home.cta.roles': 'View all roles',
    'home.trust': 'Full assessment in ~5 minutes • Instant results',
    'home.roles.title': 'Choose your role',
    'home.roles.subtitle': 'Complete competency assessment',
    'home.roles.blocks': 'Blocks',
    'home.roles.skills': 'Skills',
    'home.roles.questions': 'Questions',
    'home.roles.cta': 'Start assessment',
    'home.footer.credit': 'Based on Career Path 2026 — framework-agnostic',
    'home.footer.editor': 'Editor',

    // Quiz page
    'quiz.block': 'Block',
    'quiz.cross-skill': 'Involves multiple skills',
    'quiz.evaluating': 'Evaluating',
    'quiz.prev': '← Previous',
    'quiz.answered': 'answered',
    'quiz.of': 'of',
    'quiz.loading': 'Loading questionnaire...',

    // Common
    'common.error': 'Error',
    'common.back-home': 'Back to home',
    'common.load-error': 'Could not load content. Try reloading.',
    'common.role-not-found': 'Role not found',
    'common.role-missing': 'The role you are looking for does not exist.',

    // Levels
    'level.aprendizaje': 'Learning',
    'level.adopcion': 'Adoption',
    'level.maestria': 'Mastery',
    'level.legacy': 'Legacy',

    // Results page
    'results.header': 'Your hard skills assessment',
    'results.overall': 'Your overall level',
    'results.profile': 'Your profile shows mastery across different areas. Explore the block breakdown to identify strengths and growth opportunities.',
    'results.download': '↓ Download result',
    'results.another': 'Another assessment',
    'results.breakdown': 'Block breakdown',
    'results.level': 'Level',
    'results.loading': 'Loading result...',
    'results.no-result': 'No result found. Complete the quiz first.',

    // Admin page
    'admin.title': 'Question Editor',
    'admin.subtitle': 'Edit questions and options. Changes are saved to localStorage.',
    'admin.select-role': 'Select role',
    'admin.placeholder': '-- Choose role --',
    'admin.save': '💾 Save changes',
    'admin.reset': '↺ Restore default',
    'admin.questions': 'questions',
    'admin.modified': '(modified)',
    'admin.edit': '✏️ Edit',
    'admin.delete': '🗑️ Delete',
    'admin.modal-title': 'Edit question',
    'admin.question-text': 'Question text',
    'admin.options': 'Response options',
    'admin.option': 'Option',
    'admin.cancel': '✕ Cancel',
    'admin.back': '← Back to home',
    'admin.confirm-reset': 'Restore original questions? Changes will be lost.',
    'admin.confirm-delete': 'Delete question?',
    'admin.level': 'Level',
  },
};

export function t(key: string, lang: Language): string {
  return translations[lang][key as keyof (typeof translations)[Language]] || key;
}
