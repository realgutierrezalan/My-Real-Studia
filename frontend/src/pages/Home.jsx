import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import './Home.css';

const studyModes = [
  {
    label: 'Organiza',
    title: 'Una semana que sí puedes abarcar.',
    description: 'Convierte pendientes grandes en pasos pequeños, con fechas y prioridades claras.',
    tasks: [
      { title: 'Repasar funciones', detail: 'Matemáticas · Hoy', state: 'En curso' },
      { title: 'Preparar resumen', detail: 'Biología · Mañana', state: 'Pendiente' },
      { title: 'Resolver ejercicios', detail: 'Física · Viernes', state: 'Pendiente' },
    ],
  },
  {
    label: 'Concéntrate',
    title: 'Un bloque de estudio, sin perder el hilo.',
    description: 'Inicia una sesión enfocada y registra lo que avanzaste, no solo el tiempo.',
    tasks: [
      { title: 'Sesión de enfoque', detail: 'Matemáticas · 25 min', state: 'En marcha' },
      { title: 'Pausa breve', detail: 'Descansa la vista', state: 'Después' },
      { title: 'Anota tu avance', detail: 'Deja listo el siguiente paso', state: 'Al cerrar' },
    ],
  },
  {
    label: 'Aprende',
    title: 'Repasa mejor aquello que más cuesta.',
    description: 'Vuelve a tus tarjetas, entiende tus errores y mira tu progreso con el tiempo.',
    tasks: [
      { title: 'Tarjetas por repasar', detail: 'Biología · 8 tarjetas', state: 'Hoy' },
      { title: 'Error para revisar', detail: 'Álgebra · Signos', state: 'Nuevo' },
      { title: 'Progreso semanal', detail: '4 sesiones completadas', state: 'En curso' },
    ],
  },
];

const features = [
  {
    number: '01',
    title: 'Dale forma a tus pendientes',
    description:
      'Organiza materias, fechas y objetivos en un solo lugar. Decide qué sigue con una vista clara de tu semana.',
    tag: 'Planificación',
  },
  {
    number: '02',
    title: 'Haz espacio para concentrarte',
    description:
      'Inicia sesiones enfocadas, registra tu avance y construye un ritmo de estudio que puedas sostener.',
    tag: 'Enfoque',
  },
  {
    number: '03',
    title: 'Aprende de cada intento',
    description:
      'Practica con tarjetas, convierte apuntes en cuestionarios y descubre patrones en tus errores.',
    tag: 'Aprendizaje activo',
  },
];

const modules = [
  { name: 'Materias', description: 'Agrupa temas, tareas y ejercicios por asignatura.' },
  { name: 'Planificador', description: 'Tareas con prioridad, fechas y calendario visual.' },
  { name: 'Enfoque', description: 'Cronómetro por sesiones con tu nivel de productividad.' },
  { name: 'Diario de errores', description: 'Registra y clasifica lo que se te complica.' },
  { name: 'Repaso espaciado', description: 'Tarjetas que vuelven justo cuando toca, con SM-2.' },
  { name: 'Patrones de error', description: 'Descubre los fallos que se repiten y su causa.' },
  { name: 'Mapa de conocimientos', description: 'Ve tu dominio por materia y por tema.' },
  { name: 'Apuntes a cuestionario', description: 'Convierte tus apuntes en práctica en segundos.' },
  { name: 'Plan pre-examen', description: 'Un plan a medida para los días antes del examen.' },
  { name: 'Trayectoria académica', description: 'Habilidades, proyectos y certificaciones reales.' },
  { name: 'Estadísticas', description: 'Analítica honesta de tu tiempo, precisión y errores.' },
  { name: 'Asistente con IA', description: 'Explica conceptos, propón ejercicios y analiza errores.' },
];

const steps = [
  { number: '01', title: 'Crea tu cuenta', description: 'En menos de un minuto, sin instalar nada.' },
  { number: '02', title: 'Añade una materia', description: 'Con sus temas y las fechas que tienes.' },
  { number: '03', title: 'Empieza por algo', description: 'Una tarea, una sesión o una tarjeta. Ya es avance.' },
];

const faqs = [
  {
    question: '¿Necesito instalar algo?',
    answer:
      'No. MY REAL STUDIA es una aplicación web: creas tu cuenta y empiezas a organizar tu estudio desde el navegador.',
  },
  {
    question: '¿De dónde salen mis estadísticas?',
    answer:
      'De tus datos reales: sesiones de estudio, tareas, ejercicios y repasos. No mostramos cifras inventadas ni relleno.',
  },
  {
    question: '¿Sirve para cualquier materia?',
    answer:
      'Sí. Tú creas tus propias materias y temas, así que funciona para cualquier asignatura, curso o meta de aprendizaje.',
  },
  {
    question: '¿Y si un día no estudio?',
    answer:
      'No pasa nada. La idea es acompañarte con claridad, no presionarte: ves lo que hiciste y eliges tu siguiente paso.',
  },
];

/** Activa la aparición progresiva de las secciones al hacer scroll. */
function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.landing-page .reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  const [activeMode, setActiveMode] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const mode = studyModes[activeMode];

  useReveal();

  return (
    <main className="landing-page">
      <header className="landing-header">
        <div className="landing-header__inner">
          <Link className="landing-brand" to="/" aria-label="MY REAL STUDIA, inicio">
            <span className="landing-brand__mark" aria-hidden="true">S</span>
            <span>MY REAL STUDIA</span>
          </Link>

          <nav className="landing-nav" aria-label="Navegación principal">
            <a href="#herramientas">Herramientas</a>
            <a href="#recorrido">Así se estudia</a>
            <a href="#preguntas">Preguntas</a>
          </nav>

          <div className="landing-header__actions">
            <Link className="landing-login" to="/iniciar-sesion">Iniciar sesión</Link>
            <Link className="landing-button landing-button--small" to="/registro">
              Crear cuenta <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero__inner">
          <div className="landing-hero__copy">
            <p className="landing-kicker"><span /> Tu espacio para avanzar</p>
            <h1 id="landing-title">
              Estudiar mejor empieza con <em>un siguiente paso claro.</em>
            </h1>
            <p className="landing-hero__description">
              Organiza tus materias, enfócate en lo importante y reconoce todo lo que ya has aprendido.
              Tu vida académica, en un solo lugar.
            </p>
            <div className="landing-hero__actions">
              <Link className="landing-button" to="/registro">
                Empieza a organizarte <span aria-hidden="true">↗</span>
              </Link>
              <a className="landing-text-link" href="#recorrido">
                Explora cómo funciona <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="landing-hero__note">A tu ritmo. Con claridad. Un día a la vez.</p>
          </div>

          <div className="landing-preview" aria-label="Vista previa del espacio de estudio">
            <div className="landing-preview__top">
              <div className="landing-preview__brand">
                <span className="landing-preview__dot" />
                <span>Mi espacio de estudio</span>
              </div>
              <span className="landing-preview__date">MIÉRCOLES, 10:24</span>
            </div>

            <div className="landing-preview__welcome">
              <div>
                <span className="landing-preview__overline">TU SEMANA, CON INTENCIÓN</span>
                <h2>Hola, estudiante.</h2>
                <p>Un paso a la vez también es progreso.</p>
              </div>
              <div className="landing-progress" aria-label="Progreso semanal: 68 por ciento">
                <span>68%</span>
                <small>de tu meta</small>
              </div>
            </div>

            <div className="landing-preview__section-head">
              <strong>Lo que sigue</strong>
              <span>3 actividades</span>
            </div>

            <div className="landing-preview__tasks">
              <div className="landing-task landing-task--done">
                <span className="landing-task__check" aria-hidden="true">✓</span>
                <span className="landing-task__text">
                  <strong>Revisar apuntes</strong>
                  <small>Historia · 20 min</small>
                </span>
                <span className="landing-task__status">Listo</span>
              </div>
              <div className="landing-task landing-task--active">
                <span className="landing-task__check" aria-hidden="true">·</span>
                <span className="landing-task__text">
                  <strong>Practicar ejercicios</strong>
                  <small>Matemáticas · 25 min</small>
                </span>
                <span className="landing-task__status">Ahora</span>
              </div>
              <div className="landing-task">
                <span className="landing-task__check" aria-hidden="true" />
                <span className="landing-task__text">
                  <strong>Preparar preguntas</strong>
                  <small>Biología · Mañana</small>
                </span>
                <span className="landing-task__status">Después</span>
              </div>
            </div>

            <div className="landing-preview__footer">
              <span><i /> Sesión enfocada</span>
              <span>Tu avance cuenta</span>
            </div>
            <span className="landing-preview__orbit landing-preview__orbit--one" aria-hidden="true" />
            <span className="landing-preview__orbit landing-preview__orbit--two" aria-hidden="true" />
          </div>
        </div>
        <a className="landing-scroll" href="#herramientas">
          <span aria-hidden="true">↓</span> Sigue explorando
        </a>
      </section>

      <section className="landing-band reveal" aria-label="Cómo te ayuda la plataforma">
        <div className="landing-band__item">
          <strong>12</strong>
          <span>herramientas conectadas en un mismo espacio.</span>
        </div>
        <div className="landing-band__item">
          <strong>1</strong>
          <span>lugar para tus materias, tu tiempo y tu avance.</span>
        </div>
        <div className="landing-band__item">
          <strong>0</strong>
          <span>cifras inventadas: todo sale de tus datos reales.</span>
        </div>
      </section>

      <section className="landing-section landing-features" id="herramientas">
        <div className="landing-section__intro reveal">
          <p className="landing-kicker landing-kicker--light">Menos dispersión, más intención</p>
          <h2>Todo lo que necesitas para que el esfuerzo <em>se convierta en avance.</em></h2>
          <p>Herramientas conectadas para acompañarte antes, durante y después de estudiar.</p>
        </div>
        <div className="landing-feature-grid">
          {features.map((feature) => (
            <article className="landing-feature reveal" key={feature.number}>
              <div className="landing-feature__top">
                <span className="landing-feature__number">{feature.number}</span>
                <span className="landing-feature__tag">{feature.tag}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="landing-feature__arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section landing-modules" aria-labelledby="landing-modules-title">
        <div className="landing-modules__head reveal">
          <p className="landing-kicker landing-kicker--light">Un módulo para cada momento</p>
          <h2 id="landing-modules-title">Tu estudio, <em>pieza por pieza.</em></h2>
          <p>Activa solo lo que necesites: todo comparte tus materias, tus temas y tu progreso.</p>
        </div>
        <div className="landing-module-grid">
          {modules.map((module) => (
            <article className="landing-module reveal" key={module.name}>
              <h3>{module.name}</h3>
              <p>{module.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section landing-journey" id="recorrido">
        <div className="landing-journey__intro reveal">
          <p className="landing-kicker landing-kicker--light">Un recorrido que se adapta a ti</p>
          <h2>No necesitas tener todo resuelto. Solo empezar por <em>algo.</em></h2>
          <p>Explora cómo cambia tu espacio según lo que necesites hoy.</p>
          <div className="landing-mode-list" role="tablist" aria-label="Momentos de estudio">
            {studyModes.map((item, index) => (
              <button
                className={`landing-mode${activeMode === index ? ' is-active' : ''}`}
                id={`study-mode-${index}`}
                key={item.label}
                type="button"
                role="tab"
                aria-selected={activeMode === index}
                aria-controls="study-mode-panel"
                onClick={() => setActiveMode(index)}
              >
                <span>0{index + 1}</span> {item.label}
                <span className="landing-mode__arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>

        <div
          className="landing-mode-panel reveal"
          id="study-mode-panel"
          role="tabpanel"
          aria-labelledby={`study-mode-${activeMode}`}
        >
          <div className="landing-mode-panel__header">
            <span className="landing-mode-panel__label">HOY, A TU MANERA</span>
            <span className="landing-mode-panel__spark" aria-hidden="true">✳</span>
          </div>
          <h3>{mode.title}</h3>
          <p>{mode.description}</p>
          <div className="landing-mode-panel__list">
            {mode.tasks.map((task, index) => (
              <div className="landing-mode-task" key={task.title}>
                <span className={`landing-mode-task__number${index === 0 ? ' is-current' : ''}`}>
                  {index === 0 ? '↗' : `0${index + 1}`}
                </span>
                <span className="landing-mode-task__copy">
                  <strong>{task.title}</strong>
                  <small>{task.detail}</small>
                </span>
                <span className="landing-mode-task__state">{task.state}</span>
              </div>
            ))}
          </div>
          <div className="landing-mode-panel__foot">
            <span>Tu progreso no tiene que ser perfecto para ser real.</span>
            <span aria-hidden="true">✦</span>
          </div>
        </div>
      </section>

      <section className="landing-section landing-steps" aria-labelledby="landing-steps-title">
        <div className="landing-steps__head reveal">
          <p className="landing-kicker landing-kicker--light">Empezar es lo más fácil</p>
          <h2 id="landing-steps-title">De la intención a <em>la primera sesión.</em></h2>
        </div>
        <div className="landing-step-grid">
          {steps.map((step) => (
            <article className="landing-step reveal" key={step.number}>
              <span className="landing-step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-quote reveal">
        <p className="landing-kicker landing-kicker--light">Una forma más amable de estudiar</p>
        <blockquote>“No se trata de hacer más. Se trata de poder ver cuánto has avanzado.”</blockquote>
        <p>Empieza con una materia, una sesión o una meta pequeña.</p>
      </section>

      <section className="landing-section landing-faq" id="preguntas" aria-labelledby="landing-faq-title">
        <div className="landing-faq__head reveal">
          <p className="landing-kicker landing-kicker--light">Antes de empezar</p>
          <h2 id="landing-faq-title">Preguntas <em>frecuentes.</em></h2>
        </div>
        <div className="landing-faq__list reveal">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div className={`landing-faq__item${isOpen ? ' is-open' : ''}`} key={faq.question}>
                <button
                  className="landing-faq__question"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <span className="landing-faq__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p className="landing-faq__answer">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="landing-cta" aria-labelledby="landing-cta-title">
        <div className="landing-cta__inner">
          <div>
            <p className="landing-kicker landing-kicker--light">Tu siguiente paso empieza aquí</p>
            <h2 id="landing-cta-title">Haz que estudiar se sienta más posible.</h2>
          </div>
          <div className="landing-cta__actions">
            <Link className="landing-button landing-button--light" to="/registro">
              Crear mi cuenta <span aria-hidden="true">↗</span>
            </Link>
            <span>¿Ya tienes una cuenta? <Link to="/iniciar-sesion">Inicia sesión</Link></span>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <Link className="landing-brand" to="/">
          <span className="landing-brand__mark" aria-hidden="true">S</span>
          <span>MY REAL STUDIA</span>
        </Link>
        <span>Organiza tu estudio. Reconoce tu avance.</span>
        <a href="#inicio">Volver al inicio ↑</a>
      </footer>
    </main>
  );
}
