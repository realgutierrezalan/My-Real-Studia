/**
 * STUDIA - Plantilla: armazon de la aplicacion
 * ------------------------------------------------------------------
 * Estructura comun a las pantallas privadas: barra lateral, encabezado y
 * contenido. En pantallas pequenas la barra lateral se convierte en un panel
 * deslizante que se cierra al elegir una opcion.
 *
 * Calidad de vida:
 * - Menu lateral plegable (Ctrl/Cmd + B), estado persistido en localStorage.
 * - Paleta de comandos global (Ctrl/Cmd + K).
 *
 * El titulo de la cabecera se toma del elemento de navegacion activo.
 */

import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Sidebar from '../organisms/Sidebar.jsx';
import Topbar from '../organisms/Topbar.jsx';
import CommandPalette from '../organisms/CommandPalette.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

const SIDEBAR_STORAGE_KEY = 'studia-sidebar-collapsed';

/** Titulo de cabecera por ruta (debe coincidir con las rutas de App.jsx). */
const TITLES = {
  '/panel': 'Panel',
  '/perfil': 'Mi perfil',
  '/materias': 'Materias',
  '/recursos': 'Recursos',
  '/cronometro': 'Enfoque',
  '/planificador': 'Planificador',
  '/diario-errores': 'Diario de errores',
  '/estadisticas': 'Estadísticas',
  '/memory-lab': 'Repaso espaciado',
  '/error-dna': 'Patrones de error',
  '/knowledge-map': 'Mapa de conocimientos',
  '/study-rescue': 'Plan pre-examen',
  '/note-to-quiz': 'Apuntes a cuestionario',
  '/passport': 'Trayectoria académica',
  '/ai-companion': 'Asistente con IA',
  '/perfil-aprendizaje': 'Perfil de aprendizaje',
  '/admin/usuarios': 'Usuarios',
};

const SUBTITLES = {
  '/panel': 'Resumen de tu actividad',
};

export default function AppShell() {
  const { isAdmin, fullName } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  // Al cambiar de ruta se oculta el panel deslizante.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Persiste la preferencia de menu plegado.
  useEffect(() => {
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, collapsed ? '1' : '0');
    } catch {
      /* almacenamiento no disponible */
    }
  }, [collapsed]);

  // Atajo Ctrl/Cmd + B para plegar o expandir el menu lateral.
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        setCollapsed((previous) => !previous);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleCollapse = useCallback(() => setCollapsed((previous) => !previous), []);

  const title = /^\/materias\/\d+$/.test(location.pathname)
    ? 'Materia'
    : TITLES[location.pathname] || 'MY REAL STUDIA';
  const subtitle = SUBTITLES[location.pathname] || (isAdmin ? 'Sesión de administrador' : `Hola, ${fullName || ''}`.trim());

  return (
    <div className={`shell${open ? ' shell--open' : ''}${collapsed ? ' shell--collapsed' : ''}`}>
      {/* Enlace de salto para usuarios de teclado (accesibilidad). */}
      <a className="skip-link" href="#contenido">
        Saltar al contenido principal
      </a>

      <Sidebar
        onNavigate={() => setOpen(false)}
        collapsed={collapsed}
        onToggleCollapse={toggleCollapse}
      />
      <div className="shell__overlay" onClick={() => setOpen(false)} aria-hidden="true" />

      <div className="shell__body">
        <Topbar title={title} subtitle={subtitle} onMenuClick={() => setOpen(true)} />
        <main className="shell__main" id="contenido" tabIndex={-1}>
          <Outlet />
        </main>
      </div>

      <CommandPalette />
    </div>
  );
}
