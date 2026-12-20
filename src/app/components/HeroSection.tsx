'use client';
import React from 'react';

const HeroSection = () => {
  return (
    <div className="relative bg-white min-h-screen overflow-hidden">
        <div className="container relative z-10 mx-auto flex flex-col md:flex-row items-center justify-between p-8 pt-20">
          <section id="apresentacao" className="w-full md:w-1/2 text-left space-y-6 p-6">
            <h2 className="text-4xl sm:text-5xl font-bold leading-snug tracking-tight text-left text-ink text-balance">
              Oferecemos o <span className="bg-signal px-2 box-decoration-clone">suporte que você precisa</span> para se destacar!
            </h2>
            <p className="mt-4 text-lg text-gray-700">
              Impulsione sua empresa com soluções inovadoras de infraestrutura e suporte especializado. Com expertise em redes, suporte técnico e otimização de processos, oferecemos abordagens personalizadas que garantem máxima eficiência e segurança. Assim, você pode focar no que realmente importa: o crescimento sustentável e estratégico do seu negócio.
            </p>
            <a href="#contato" className="btn-primary mt-6">
              Fale Conosco
            </a>
          </section>

          <div className="hidden md:block w-full md:w-1/2 pl-0 md:pl-16">
            <img
              src="/images/herosection.png"
              alt="Imagem de suporte"
              className="w-full h-auto object-cover"
              style={{ maxHeight: '100vh' }}
            />
          </div>
        </div>
      </div>
  );
};

export default HeroSection;