/**
 * STUDIA - Utilidad de tema (claro / oscuro)
 * ------------------------------------------------------------------
 * El tema se guarda en localStorage y se refleja en <html data-theme>. El
 * primer pintado lo resuelve un script en index.html para evitar parpadeos;
 * este modulo gestiona los cambios posteriores desde la interfaz.
 */

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'studia-theme';
const THEMES = ['light', 'dark'];

/** Tema guardado o, si no hay preferencia, el del sistema operativo. */
export function getPreferredTheme() {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (THEMES.includes(stored)) return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Aplica el tema al elemento raiz del documento. */
export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

/**
 * Hook de tema: devuelve el tema actual y una funcion para alternarlo.
 * Persiste la eleccion y la aplica de inmediato.
 */
export function useTheme() {
  const [theme, setTheme] = useState(getPreferredTheme);

  useEffect(() => {
    applyTheme(theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, setTheme, toggleTheme };
}
