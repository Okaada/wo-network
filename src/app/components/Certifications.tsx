const certifications = [
  { src: '/images/itil.png', name: 'ITIL Foundation', code: 'ITIL' },
  { src: '/images/cobit.png', name: 'COBIT Foundation', code: 'COBIT' },
  { src: '/images/itsm20000.png', name: 'ISO/IEC 20000', code: 'ISO 20000' },
  { src: '/images/az900.png', name: 'Azure Fundamentals', code: 'AZ-900' },
  { src: '/images/adm.png', name: 'Azure Administrator', code: 'AZ-104' },
  { src: '/images/azure-arch.png', name: 'Azure Solutions Architect Expert', code: 'AZ-305' },
  { src: '/images/desk.png', name: 'Azure Virtual Desktop Specialty', code: 'AZ-140' },
];

const Certifications = () => {
  return (
    <section id="certificacoes" aria-labelledby="cert-title" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-6 border-b-2 border-on-wall pb-8 lg:grid-cols-2 lg:items-end">
          <h2 id="cert-title" className="font-display text-5xl font-extrabold uppercase leading-[0.9] sm:text-7xl">
            Equipe
            <br />
            certificada
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-on-wall-soft lg:justify-self-end">
            Certificações da nossa equipe em gestão de serviços, governança e nuvem Microsoft.
          </p>
        </div>

        <ul className="grid grid-cols-2 border-b-2 border-on-wall sm:grid-cols-4 lg:grid-cols-7">
          {certifications.map((c) => (
            <li key={c.code} className="flex flex-col items-center border-b border-[color-mix(in_srgb,var(--on-wall)_25%,transparent)] px-3 pb-6 pt-8 text-center lg:border-b-0 lg:border-r lg:last:border-r-0">
              <img src={c.src} alt="" className="h-24 w-24 object-contain" loading="lazy" />
              <span className="mt-4 font-display text-xl font-bold uppercase tracking-[0.06em]">{c.code}</span>
              <span className="mt-1 text-sm leading-snug text-on-wall-soft">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Certifications;
