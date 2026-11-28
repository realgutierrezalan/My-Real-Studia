/**
 * STUDIA - Organismo: Barra lateral de navegacion
 * ------------------------------------------------------------------
 * Agrupa los accesos segun el rol. Es solo presentacion: la autorizacion real
 * la aplica el backend en cada peticion.
 *
 * Mejoras de calidad de vida:
 * - Menu plegable a iconos (estado persistido en localStorage por AppShell).
 * - Favoritos: cada entrada se puede fijar y aparece en una seccion "Favoritos".
 *
 * Las secciones viven en src/config/navigation.js (fuente unica que tambien
 * usa la paleta de comandos).
 *
 * @param {{onNavigate?:Function, collapsed?:boolean, onToggleCollapse?:Function}} props
 */

import { useEffect, useMemo, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

import Icon from '../atoms/Icon.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { getSections, flattenSections } from '../../config/navigation.js';

const appName = import.meta.env.VITE_APP_NAME || 'MY REAL STUDIA';
const FAVORITES_KEY = 'studia-nav-favorites';

/** Lee los favoritos guardados, tolerando almacenamiento no disponible. */
function readFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function Sidebar({ onNavigate, collapsed = false, onToggleCollapse }) {
  const { isAdmin, isTutor } = useAuth();
  const sections = getSections({ isAdmin, isTutor });
  const [favorites, setFavorites] = useState(readFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      /* almacenamiento no disponible: los favoritos viven solo en memoria */
    }
  }, [favorites]);

  const allItems = useMemo(() => flattenSections(sections), [sections]);
  const favoriteItems = useMemo(
    () => favorites.map((to) => allItems.find((item) => item.to === to)).filter(Boolean),
    [favorites, allItems],
  );

  const toggleFavorite = (to) => {
    setFavorites((previous) =>
      previous.includes(to) ? previous.filter((path) => path !== to) : [...previous, to],
    );
  };

  const renderLink = (item) => {
    const isFavorite = favorites.includes(item.to);
    return (
      <div className="sidenav__row" key={`${item.group || 'fav'}-${item.to}`}>
        <NavLink
          to={item.to}
          className="sidenav__link"
          onClick={onNavigate}
          end={item.to === '/panel'}
          title={collapsed ? item.label : undefined}
        >
          <Icon name={item.icon} size={18} />
          <span className="sidenav__text">{item.label}</span>
        </NavLink>
        <button
          type="button"
          className={`sidenav__pin${isFavorite ? ' sidenav__pin--active' : ''}`}
          onClick={() => toggleFavorite(item.to)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Quitar ${item.label} de favoritos` : `Fijar ${item.label} en favoritos`}
          title={isFavorite ? 'Quitar de favoritos' : 'Anadir a favoritos'}
        >
          <Icon name="star" size={13} />
        </button>
      </div>
    );
  };

  return (
    <aside className="shell__sidebar" aria-label="Navegacion principal">
      <div className="sidebar__head">
        <Link to="/panel" className="brand" onClick={onNavigate}>
          <span className="brand__logo">S</span>
          <div className="brand__meta">
            <h1 className="brand__title">{appName}</h1>
            <p className="brand__subtitle">Aprendizaje organizado</p>
          </div>
        </Link>
        <button
          type="button"
          className="sidebar__collapse"
          onClick={onToggleCollapse}
          aria-pressed={collapsed}
          aria-label={collapsed ? 'Expandir menu lateral' : 'Plegar menu lateral'}
          title={collapsed ? 'Expandir menu (Ctrl+B)' : 'Plegar menu (Ctrl+B)'}
        >
          <Icon name={collapsed ? 'chevronRight' : 'chevronLeft'} size={18} />
        </button>
      </div>

      <nav className="sidenav">
        {favoriteItems.length > 0 && (
          <div>
            <p className="sidenav__label">Favoritos</p>
            {favoriteItems.map(renderLink)}
          </div>
        )}

        {sections.map((section) => (
          <div key={section.label}>
            <p className="sidenav__label">{section.label}</p>
            {section.items.map(renderLink)}
          </div>
        ))}
      </nav>
    </aside>
  );
}
