'use client';
import { useTheme } from 'next-themes';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

// Icon follows the `.dark` class next-themes sets before paint, so the button renders without waiting for hydration.
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="rounded-md p-2 text-on-wall transition-colors hover:bg-black/10 dark:hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
      aria-label="Alternar tema claro ou escuro"
    >
      <MoonIcon className="h-5 w-5 text-on-wall dark:hidden" aria-hidden="true" />
      <SunIcon className="hidden h-5 w-5 text-signal dark:block" aria-hidden="true" />
    </button>
  );
}
