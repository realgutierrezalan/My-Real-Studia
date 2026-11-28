/**
 * STUDIA - Organismo: Paleta de comandos
 * ------------------------------------------------------------------
 * Buscador global (tipo "command palette") que permite saltar a cualquier
 * modulo con el teclado. Se abre con Ctrl/Cmd + K o desde el boton de la
 * barra superior, y navega con las flechas + Enter.
 *
 * Reutiliza la configuracion de navegacion (src/config/navigation.js), por lo
 * que toda ruta nueva del menu aparece aqui automatically.
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Portal from '../atoms/Portal.jsx';
import Icon from '../atoms/Icon.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { getSections, flattenSections } from '../../config/navigation.js';

/** Evento global para abrir la paleta desde cualquier componente. */
export const OPEN_COMMAND_PALETTE_EVENT = 'studia:open-command-palette';

/** Normaliza texto: minusculas y sin acentos, para comparar de forma laxa. */
const normalize = (value) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export default function CommandPalette() {
  const { isAdmin, isTutor } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(
    () => flattenSections(getSections({ isAdmin, isTutor })),
    [isAdmin, isTutor],
  );

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return items;
    return items.filter((item) => normalize(`${item.label} ${item.group}`).includes(q));
  }, [items, query]);

  // Apertura por atajo (Ctrl/Cmd + K) y por evento personalizado.
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((previous) => !previous);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    };
  }, []);

  // Al abrir: reinicia el estado y enfoca el campo de busqueda.
  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(id);
  }, [open]);

  // Cada cambio de busqueda vuelve a la primera coincidencia.
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const close = () => setOpen(false);

  const select = (item) => {
    if (!item) return;
    close();
    navigate(item.to);
  };

  const onInputKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      select(results[activeIndex]);
    }
  };

  if (!open) return null;

  return (
    <Portal>
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="Paleta de comandos" onMouseDown={close}>
        <div className="cmdk__panel" onMouseDown={(event) => event.stopPropagation()}>
          <div className="cmdk__search">
            <Icon name="search" size={18} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={onInputKeyDown}
              placeholder="Buscar un modulo y pulsar Enter..."
              aria-label="Buscar en la paleta de comandos"
              autoComplete="off"
              spellCheck="false"
            />
            <kbd className="cmdk__kbd">Esc</kbd>
          </div>

          <ul className="cmdk__list" role="listbox">
            {results.length === 0 && <li className="cmdk__empty">Sin resultados para «{query}».</li>}
            {results.map((item, index) => (
              <li key={item.to} role="presentation">
                <button
                  type="button"
                  className={`cmdk__item${index === activeIndex ? ' cmdk__item--active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => select(item)}
                  role="option"
                  aria-selected={index === activeIndex}
                >
                  <Icon name={item.icon} size={17} />
                  <span className="cmdk__item-label">{item.label}</span>
                  <span className="cmdk__item-group">{item.group}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="cmdk__foot">
            <span className="cmdk__hint">
              <kbd>↑</kbd>
              <kbd>↓</kbd> navegar
            </span>
            <span className="cmdk__hint">
              <kbd>Enter</kbd> abrir
            </span>
            <span className="cmdk__hint">
              <kbd>Ctrl</kbd>+<kbd>K</kbd> paleta
            </span>
          </div>
        </div>
      </div>
    </Portal>
  );
}
