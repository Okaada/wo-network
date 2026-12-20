const About = () => {
  return (
    <section id="historia" aria-labelledby="historia-title" className="bg-graphite px-4 py-16 text-[#e8eaec] dark:border-y-2 dark:border-signal sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <h2 id="historia-title" className="text-balance font-display text-5xl font-extrabold uppercase leading-[0.9] sm:text-7xl">
            Nascemos para simplificar
            <br />
            a gestão de TI.
          </h2>
        </div>
        <div className="space-y-6 self-end text-lg leading-relaxed text-[#c9ced3]">
          <p>
            A W.O Network nasceu em 3 de agosto de 2000 com o compromisso de simplificar a gestão de serviços de
            tecnologia da informação, com soluções eficientes, personalizadas e de alta qualidade para cada cliente.
          </p>
          <p>
            Com uma equipe qualificada, atuamos em conectorização óptica, fusão e certificação, cabeamento
            estruturado, organização de racks, manutenção de computadores e consultoria em ambientes Windows e Linux.
          </p>
          <a href="#contato" className="link-etch inline-block font-display text-xl font-semibold uppercase tracking-[0.08em] text-white">
            Fale com a equipe
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
