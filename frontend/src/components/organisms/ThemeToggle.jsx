/**
 * STUDIA - Organismo: conmutador de tema
 * ------------------------------------------------------------------
 * Alterna entre tema claro y oscuro. La preferencia se guarda y se aplica de
 * inmediato (ver utils/theme.js).
 */

import Icon from '../atoms/Icon.jsx';
import { useTheme } from '../../utils/theme.js';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="topbar__icon-button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
      title={isDark ? 'Tema claro' : 'Tema oscuro'}
    >
      <Icon name={isDark ? 'sun' : 'moon'} size={20} />
    </button>
  );
}
