import { ArrowUpRight, CalendarCheck2, Gift, ShieldCheck, Sparkles } from 'lucide-react';
import type { Language } from '../types';

interface ChristmasSectionProps {
  language: Language;
}

const CONTENT = {
  'pt-BR': {
    eyebrow: 'Natal MAGINF · Feche o ano com clareza',
    title: 'Um fim de ano mais leve começa com uma operação de TI preparada.',
    description:
      'Enquanto sua equipe celebra, a tecnologia precisa continuar previsível. Neste Natal, a MAGINF ajuda sua empresa a encerrar o ano com menos improviso, mais proteção e um próximo passo claro para 2026.',
    primary: 'Preparar minha operação',
    secondary: 'Falar com a MAGINF',
    cards: [
      ['Continuidade sem improviso', 'Rotinas e monitoramento para atravessar o recesso com mais tranquilidade.', ShieldCheck],
      ['Plano para o próximo ano', 'Prioridades técnicas organizadas para começar 2026 com direção.', CalendarCheck2],
      ['Cuidado que vira confiança', 'Uma base de TI bem cuidada é o melhor presente para a operação.', Gift],
    ],
    footer: 'Boas festas · mais estabilidade para o que realmente importa',
    footerLink: 'Conhecer a MAGINF',
  },
  en: {
    eyebrow: 'MAGINF Christmas · Close the year with clarity',
    title: 'A lighter year-end starts with an IT operation that is ready.',
    description:
      'While your team celebrates, technology still needs to stay predictable. This Christmas, MAGINF helps your business close the year with less improvisation, stronger protection and a clear next step for 2026.',
    primary: 'Prepare my operation',
    secondary: 'Talk to MAGINF',
    cards: [
      ['Continuity without improvisation', 'Routines and monitoring to move through the break with greater peace of mind.', ShieldCheck],
      ['A plan for the year ahead', 'Technical priorities organized so 2026 starts with direction.', CalendarCheck2],
      ['Care that builds confidence', 'A well-managed IT foundation is the best gift for your operation.', Gift],
    ],
    footer: 'Happy holidays · more stability for what matters most',
    footerLink: 'Discover MAGINF',
  },
} as const;

export default function ChristmasSection({ language }: ChristmasSectionProps) {
  const content = CONTENT[language];

  return (
    <section id="natal" className="relative overflow-hidden bg-[#151515] px-5 py-20 text-white sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute inset-0 opacity-80" aria-hidden="true">
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#9f1239]/25 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#166534]/25 blur-3xl" />
        <div className="absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full bg-[#f59e0b]/10 blur-3xl" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f59e0b]/80 to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#f59e0b]/35 bg-[#f59e0b]/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#fbbf24]">
              <Sparkles size={13} aria-hidden="true" />
              {content.eyebrow}
            </div>
            <h2 className="max-w-3xl text-4xl font-black tracking-[-0.055em] sm:text-5xl lg:text-6xl">{content.title}</h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">{content.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#diagnostico" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#f59e0b] px-5 text-xs font-black uppercase tracking-[0.13em] text-[#21130a] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbbf24]">
                {content.primary} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href="#contato" className="inline-flex min-h-12 items-center rounded-xl border border-white/20 bg-white/5 px-5 text-xs font-black uppercase tracking-[0.13em] text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbbf24]">
                {content.secondary}
              </a>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {content.cards.map(([title, description, Icon]) => (
              <div key={title} className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm transition-colors hover:border-[#f59e0b]/40 hover:bg-white/[0.08]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#9f1239]/80 text-[#fbbf24]" aria-hidden="true"><Icon size={21} /></span>
                <div>
                  <h3 className="font-black tracking-[-0.02em]">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-white/55">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm font-semibold text-white/55">
          <span>{content.footer}</span>
          <a href="#servicos" className="font-black text-[#fbbf24] underline decoration-[#9f1239] decoration-2 underline-offset-4">{content.footerLink}</a>
        </div>
      </div>
    </section>
  );
}
