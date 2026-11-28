/**
 * STUDIA - Organismo: Encabezado
 * ------------------------------------------------------------------
 * Barra superior con el titulo de la pantalla, el disparador del menu en
 * pantallas pequenas y el menu del usuario.
 *
 * @param {{title?:string, subtitle?:string, onMenuClick:Function, actions?:React.ReactNode}} props
 */

import Icon from '../atoms/Icon.jsx';
import UserMenu from './UserMenu.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { OPEN_COMMAND_PALETTE_EVENT } from './CommandPalette.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Topbar({ title, subtitle, onMenuClick, actions }) {
  const { fullName } = useAuth();

  return (
    <header className="topbar">
      <button type="button" className="topbar__menu" onClick={onMenuClick} aria-label="Abrir navegacion">
        <Icon name="menu" size={20} />
      </button>

      <div>
        <h2 className="topbar__title">{title}</h2>
        <p className="topbar__subtitle">{subtitle || `Hola, ${fullName || 'bienvenido'}`}</p>
      </div>

      <div className="topbar__spacer" />

      <div className="topbar__actions">
        {actions}
        {/* Disparador visible de la paleta de comandos (Ctrl/Cmd + K). */}
        <button
          type="button"
          className="topbar__search"
          onClick={() => window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE_EVENT))}
          aria-label="Abrir paleta de comandos"
          title="Buscar en la aplicacion (Ctrl + K)"
        >
          <Icon name="search" size={16} />
          <span className="topbar__search-text">Buscar</span>
          <kbd className="topbar__search-kbd">Ctrl K</kbd>
        </button>
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
