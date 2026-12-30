export type Theme = 'dark' | 'light';

const THEME_COOKIE_MAX_AGE = 30 * 24 * 60 * 60;
export const DARK_QUERY = '(prefers-color-scheme: dark)';

// Cor da barra do navegador no celular, igual ao --background de cada tema
export const themeColors: Record<Theme, string> = { light: '#fbfbfc', dark: '#0c0c0f' };

export const isTheme = (value?: string): value is Theme => value === 'dark' || value === 'light';

// Roda antes da primeira pintura: sem escolha salva, usa o tema do dispositivo
export const themeScript = `(function(){try{var m=document.cookie.match(/(?:^|; )theme=(dark|light)/);document.documentElement.setAttribute('data-theme',m?m[1]:matchMedia('${DARK_QUERY}').matches?'dark':'light')}catch(e){}})()`;

// Escolha salva; sem ela, o tema do dispositivo
export const readTheme = (): Theme => {
  try {
    const saved = document.cookie.match(/(?:^|; )theme=(\w+)/)?.[1];
    if (isTheme(saved)) return saved;
    return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
  } catch {
    return 'dark';
  }
};

export const saveTheme = (theme: Theme) => {
  document.cookie = `theme=${theme}; path=/; max-age=${THEME_COOKIE_MAX_AGE}; samesite=lax`;
};

export const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', themeColors[theme]));

  if (root.dataset.theme === theme) return;

  // Sem transições durante a troca, para todas as cores mudarem juntas
  root.dataset.themeSwitching = '';
  root.dataset.theme = theme;
  void window.getComputedStyle(document.body).color;
  setTimeout(() => delete root.dataset.themeSwitching, 50);
};

// Revela o novo tema em um círculo que cresce a partir do ponto informado
export const revealTheme = (update: () => void, x: number, y: number) => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !document.startViewTransition) {
    update();
    return;
  }

  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  document
    .startViewTransition(update)
    .ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    })
    // Uma nova troca antes do fim cancela a anterior
    .catch(() => undefined);
};
