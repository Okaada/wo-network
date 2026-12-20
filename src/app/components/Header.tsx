'use client';
import React, { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import ThemeToggle from '@/app/components/ThemeToggle';
import Logo from '@/app/components/Logo';

const links = [
  { href: '#servicos', text: 'Serviços' },
  { href: '#historia', text: 'Desde 2000' },
  { href: '#certificacoes', text: 'Certificações' },
  { href: 'https://wonetwork.vagas.solides.com.br', text: 'Trabalhe conosco', external: true },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-wall/95 backdrop-blur-sm dark:border-white/10">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center gap-8 px-5 sm:px-8">
        <a href="#topo" aria-label="W.O Network, página inicial" className="shrink-0 rounded-md text-[#4a4a4a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal dark:text-[#e8eaec]">
          <Logo />
        </a>

        <nav aria-label="Principal" className="ml-auto hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="font-display text-lg font-semibold uppercase tracking-[0.08em] text-on-wall decoration-signal decoration-[3px] underline-offset-[10px] hover:underline focus-visible:underline focus-visible:outline-none"
            >
              {l.text}
            </a>
          ))}
          <a href="#contato" className="btn-signal px-5 py-2.5 text-lg">Solicitar atendimento</a>
          <ThemeToggle />
        </nav>

        <div className="ml-auto flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            className="rounded-md p-2 text-on-wall focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
          >
            {isOpen ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="menu-mobile" aria-label="Principal" className="border-t border-black/10 bg-wall px-5 pb-5 pt-2 dark:border-white/10 md:hidden">
          {[...links, { href: '#contato', text: 'Contato' }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setIsOpen(false)}
              {...('external' in l && l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="block border-b border-black/10 py-3 font-display text-xl font-semibold uppercase tracking-[0.08em] text-on-wall dark:border-white/10"
            >
              {l.text}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
