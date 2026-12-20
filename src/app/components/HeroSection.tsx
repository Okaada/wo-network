import Barcode from './Barcode';

const FOUNDED = new Date(2000, 7, 3);

const yearsInService = () => {
  const now = new Date();
  const anniversaryPassed =
    now.getMonth() > FOUNDED.getMonth() ||
    (now.getMonth() === FOUNDED.getMonth() && now.getDate() >= FOUNDED.getDate());
  return now.getFullYear() - FOUNDED.getFullYear() - (anniversaryPassed ? 0 : 1);
};

const HeroSection = () => {
  const years = yearsInService();

  return (
    <section id="topo" aria-labelledby="hero-title" className="px-4 pb-10 pt-[96px] sm:px-8 sm:pb-16 sm:pt-[104px]">
      <div className="tag tag-holes mx-auto flex max-w-[1320px] flex-col px-7 py-10 sm:px-14 sm:py-14 lg:px-20 lg:py-16">
        <div className="flex justify-end font-display text-base font-bold uppercase tracking-[0.2em] sm:text-xl">
          <span className="inlay">Nº WO-2000-08-03</span>
        </div>

        <h1 id="hero-title" className="mt-8 font-display text-[clamp(3.5rem,10vw,8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.01em] sm:mt-10">
          Em serviço
          <br />
          desde 2000.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-etch-soft sm:text-xl">
          Suporte técnico e infraestrutura de TI dentro da sua empresa: técnicos em campo,
          profissionais alocados, redes, fibra óptica e projetos.
        </p>

        <dl className="order-last mt-10 grid grid-cols-1 border-t-2 border-rule sm:order-none sm:grid-cols-2 lg:grid-cols-4 lg:border-b-2">
          {[
            { k: 'Fundação', v: `3 de agosto de 2000 · ${years} anos` },
            { k: 'Atendimento', v: 'No local · Field Service' },
            { k: 'Especialidades', v: 'Redes · Fibra · Servidores' },
            { k: 'Contato', v: 'contato@wonetwork.com.br', href: 'mailto:contato@wonetwork.com.br' },
          ].map((c, i) => (
            <div
              key={c.k}
              className={`border-b-2 border-rule py-4 pr-4 lg:border-b-0 ${['', 'sm:border-l-2 sm:pl-4', 'lg:border-l-2 lg:pl-4', 'sm:border-l-2 sm:pl-4'][i]}`}
            >
              <dt className="field-label">{c.k}</dt>
              <dd className="mt-1 text-lg font-medium">
                {'href' in c ? <a href={c.href} className="link-etch">{c.v}</a> : c.v}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#contato" className="btn-signal">Solicitar atendimento</a>
            <a href="#servicos" className="link-etch font-display text-xl font-semibold uppercase tracking-[0.08em]">
              Ver serviços
            </a>
          </div>
          <div className="relative w-[260px] overflow-hidden sm:w-[300px]" style={{ ['--scan-w' as string]: '300px' }}>
            <Barcode value="WO-2000-08-03" className="h-14 w-full text-etch" />
            <span className="scan-line pointer-events-none absolute inset-y-[-4px] left-0 w-[3px] bg-signal shadow-[0_0_0_1px_rgb(0_0_0/0.15)]" aria-hidden="true" />
            <p className="mt-1 text-right font-display text-sm font-semibold tracking-[0.3em]">WO-2000-08-03</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
