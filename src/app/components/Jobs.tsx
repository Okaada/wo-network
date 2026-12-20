const services = [
  {
    title: 'Suporte técnico · Field Service',
    body: 'Analistas e técnicos atuam diretamente na sua empresa para resolver problemas rapidamente. Se necessário, os profissionais ficam alocados, com suporte contínuo e personalizado.',
    items: ['Atendimento no local', 'Profissionais alocados', 'Manutenção de computadores'],
    lead: true,
  },
  {
    title: 'Projetos de infraestrutura',
    body: 'Serviços completos para a infraestrutura de TI do seu ambiente.',
    items: [
      'Firewall Fortigate e segurança de rede',
      'Infraestrutura para projetos SAP S/4HANA',
      'WSUS e atualização centralizada',
      'Migração de Active Directory e domínios',
      'Virtualização com VMware e Hyper-V',
    ],
  },
  {
    title: 'Fibra óptica',
    body: 'Conectividade de alta performance, com velocidade e confiabilidade para a sua rede.',
    items: ['Conectorização óptica', 'Fusão', 'Certificação'],
  },
  {
    title: 'Infraestrutura de redes',
    body: 'Peças e soluções completas para a sua rede física.',
    items: ['Cabeamento estruturado', 'Organização de racks', 'Cabos, conectores, switches e roteadores'],
  },
  {
    title: 'Governança e consultoria',
    body: 'Controle, eficiência e conformidade nos processos de TI, alinhados às melhores práticas de mercado.',
    items: ['Políticas e monitoramento de ativos', 'Consultoria Windows e Linux'],
  },
];

const Jobs = () => {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-6 border-b-2 border-on-wall pb-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 id="servicos-title" className="font-display text-5xl font-extrabold uppercase leading-[0.9] sm:text-7xl">
            O que a gente
            <br />
            mantém rodando
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-on-wall-soft lg:justify-self-end">
            Do cabo ao servidor. A mesma equipe faz a parte física da rede e a parte lógica da sua infraestrutura.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <li
              key={s.title}
              className={`tag tag-holes flex flex-col px-7 py-9 sm:px-9 ${
                s.lead ? 'md:col-span-2 lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:px-14 lg:py-12' : ''
              }`}
            >
              <div className="flex-1">
                <h3 className={`font-display font-bold uppercase leading-[0.95] ${s.lead ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}>
                  {s.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-etch-soft sm:text-lg">{s.body}</p>
              </div>
              <ul className={`mt-6 border-t-2 border-rule ${s.lead ? 'lg:mt-0 lg:self-end' : ''}`}>
                {s.items.map((it) => (
                  <li key={it} className="border-b border-[color-mix(in_srgb,var(--rule)_35%,transparent)] py-2.5 text-base font-medium">
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Jobs;
