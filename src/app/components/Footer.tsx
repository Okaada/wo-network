import Logo from './Logo';

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const linkClass = 'text-[#c9ced3] decoration-signal decoration-2 underline-offset-4 hover:text-white hover:underline';

const Footer = () => {
  return (
    <footer className="bg-graphite px-4 py-12 text-[#c9ced3] sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <Logo className="text-[#e8eaec]" />
            <p className="max-w-sm text-base leading-relaxed">
              Suporte técnico e infraestrutura de TI. Em serviço desde 3 de agosto de 2000.
            </p>
            <a
              href="https://www.linkedin.com/company/w-o-network-ltda-epp"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 ${linkClass}`}
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          </div>

          <nav aria-label="Rodapé" className="space-y-3">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#9aa2ab]">Navegação</p>
            {[
              ['#servicos', 'Serviços'],
              ['#historia', 'Desde 2000'],
              ['#certificacoes', 'Certificações'],
              ['#contato', 'Contato'],
            ].map(([href, text]) => (
              <a key={href} href={href} className={`block ${linkClass}`}>
                {text}
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#9aa2ab]">Contato</p>
            <a href="mailto:contato@wonetwork.com.br" className={`block ${linkClass}`}>
              contato@wonetwork.com.br
            </a>
            <a href="https://wonetwork.vagas.solides.com.br" target="_blank" rel="noopener noreferrer" className={`block ${linkClass}`}>
              Trabalhe conosco
            </a>
          </div>
        </div>

        <p className="pt-6 text-sm text-[#9aa2ab]">
          © {new Date().getFullYear()} W.O Network. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
