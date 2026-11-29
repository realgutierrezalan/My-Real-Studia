/**
 * STUDIA - Configuracion de navegacion
 * ------------------------------------------------------------------
 * Fuente unica de verdad de las secciones del menu lateral. La consumen el
 * Sidebar (menu plegable + favoritos) y la paleta de comandos (Ctrl/Cmd + K).
 *
 * Cada entrada debe apuntar a una ruta existente en App.jsx. Las materias,
 * temas, tareas y ejercicios se gestionan dentro del panel de la materia
 * (/materias/:id), por lo que aqui solo se enlaza a /materias.
 */

/** Secciones del estudiante: su propio contenido academico. */
export const STUDENT_SECTIONS = [
  {
    label: 'General',
    items: [
      { to: '/panel', label: 'Panel', icon: 'dashboard' },
      { to: '/perfil', label: 'Mi perfil', icon: 'user' },
    ],
  },
  {
    label: 'Mi estudio',
    items: [
      { to: '/materias', label: 'Materias', icon: 'book' },
      { to: '/recursos', label: 'Recursos', icon: 'link' },
      { to: '/cronometro', label: 'Enfoque', icon: 'clock' },
      { to: '/planificador', label: 'Planificador', icon: 'calendar' },
      { to: '/study-rescue', label: 'Plan pre-examen', icon: 'shield' },
      { to: '/diario-errores', label: 'Diario de errores', icon: 'alert' },
    ],
  },
  {
    label: 'Aprendizaje',
    items: [
      { to: '/memory-lab', label: 'Repaso espaciado', icon: 'layers' },
      { to: '/error-dna', label: 'Patrones de error', icon: 'bug' },
      { to: '/knowledge-map', label: 'Mapa de conocimientos', icon: 'map' },
      { to: '/note-to-quiz', label: 'Apuntes a cuestionario', icon: 'quiz' },
      { to: '/passport', label: 'Trayectoria académica', icon: 'award' },
      { to: '/estadisticas', label: 'Estadísticas', icon: 'chart' },
      { to: '/ai-companion', label: 'Asistente con IA', icon: 'sparkles' },
      { to: '/perfil-aprendizaje', label: 'Perfil de aprendizaje', icon: 'target' },
    ],
  },
];

/** Secciones del administrador: gestion del sistema y del contenido. */
export const ADMIN_SECTIONS = [
  {
    label: 'General',
    items: [
      { to: '/panel', label: 'Panel', icon: 'dashboard' },
      { to: '/estadisticas', label: 'Estadísticas', icon: 'chart' },
      { to: '/perfil', label: 'Mi perfil', icon: 'user' },
    ],
  },
  {
    label: 'Docencia',
    items: [{ to: '/docencia', label: 'Docencia', icon: 'users' }],
  },
  {
    label: 'Administracion',
    items: [{ to: '/admin/usuarios', label: 'Usuarios', icon: 'settings' }],
  },
  {
    label: 'Contenido academico',
    items: [
      { to: '/materias', label: 'Materias', icon: 'book' },
      { to: '/recursos', label: 'Recursos', icon: 'link' },
    ],
  },
];

/** Secciones del docente (rol tutor): acompanamiento de los alumnos. */
export const TEACHER_SECTIONS = [
  {
    label: 'General',
    items: [
      { to: '/panel', label: 'Panel', icon: 'dashboard' },
      { to: '/perfil', label: 'Mi perfil', icon: 'user' },
    ],
  },
  {
    label: 'Docencia',
    items: [{ to: '/docencia', label: 'Docencia', icon: 'users' }],
  },
];

/** Devuelve las secciones segun el rol del usuario en sesion. */
export function getSections({ isAdmin, isTutor } = {}) {
  if (isAdmin) return ADMIN_SECTIONS;
  if (isTutor) return TEACHER_SECTIONS;
  return STUDENT_SECTIONS;
}

/** Aplana las secciones en una lista de entradas anotadas con su grupo. */
export function flattenSections(sections) {
  return sections.flatMap((section) =>
    section.items.map((item) => ({ ...item, group: section.label })),
  );
}
