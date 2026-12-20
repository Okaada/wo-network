'use client';
import React, { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const fields = [
  { name: 'name', label: 'Nome', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Telefone', type: 'tel', autoComplete: 'tel' },
] as const;

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: 'contato@wonetwork.com.br',
          subject: `Contato de ${formData.name}`,
          text: `Telefone para contato: ${formData.phone}\nMensagem: ${formData.message}`,
          email: formData.email,
        }),
      });

      if (res.ok) {
        setStatus('sent');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClasses =
    'mt-2 block w-full rounded-md border-2 border-graphite bg-white px-3.5 py-3 text-base text-graphite placeholder:text-[#5f666d] focus:outline-none focus:ring-[3px] focus:ring-signal dark:border-[#aab1b9] dark:bg-[#1f2327] dark:text-[#e8eaec] dark:placeholder:text-[#9aa2ab]';

  return (
    <section id="contato" aria-labelledby="contato-title" className="px-4 pb-16 sm:px-8 sm:pb-24">
      <div className="tag tag-holes mx-auto grid max-w-[1320px] gap-10 px-7 py-10 sm:px-14 sm:py-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-20 lg:py-16">
        <div>
          <h2 id="contato-title" className="font-display text-5xl font-extrabold uppercase leading-[0.9] sm:text-7xl">
            Solicite
            <br />
            atendimento
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-etch-soft">
            Conte o que precisa: suporte no local, um projeto de infraestrutura ou profissionais alocados.
            A equipe responde pelo email ou telefone informado.
          </p>
          <dl className="mt-8 border-t-2 border-rule">
            <div className="border-b-2 border-rule py-4">
              <dt className="field-label">Email</dt>
              <dd className="mt-1 text-lg font-medium">
                <a href="mailto:contato@wonetwork.com.br" className="link-etch">contato@wonetwork.com.br</a>
              </dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.name} className={f.name === 'name' ? 'sm:col-span-2' : ''}>
                <label htmlFor={`cf-${f.name}`} className="field-label text-etch">
                  {f.label}
                </label>
                <input
                  id={`cf-${f.name}`}
                  type={f.type}
                  name={f.name}
                  autoComplete={f.autoComplete}
                  value={formData[f.name]}
                  onChange={handleInputChange}
                  className={inputClasses}
                  required
                />
              </div>
            ))}
          </div>
          <div>
            <label htmlFor="cf-message" className="field-label text-etch">
              O que você precisa
            </label>
            <textarea
              id="cf-message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              className={inputClasses}
              rows={5}
              placeholder="Ex.: técnico no local para 3 filiais, migração de Active Directory…"
              required
            />
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <button type="submit" disabled={status === 'sending'} className="btn-signal">
              {status === 'sending' ? 'Enviando…' : 'Enviar solicitação'}
            </button>
            <p role="status" className="text-base font-medium">
              {status === 'sent' && 'Solicitação enviada. Entraremos em contato em breve.'}
              {status === 'error' && (
                <span className="text-[#8a1c12] dark:text-[#ffb4a8]">
                  Não foi possível enviar. Tente de novo ou escreva para contato@wonetwork.com.br.
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
