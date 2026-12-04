import React, { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  LogoMark, IconBuilding, IconBot, IconBriefcase, IconPhone, IconCamera, IconChip, IconCheck, IconArrow,
  IconShield, IconCloud, IconHeadset, IconPlug, IconFace, IconWhats, IconApple, IconPlay,
} from './icons';

const WHATS = '5581999493640';
const WHATS_TXT = '(81) 99949-3640';
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.softdotpro.portaria';
const APPSTORE_URL = 'https://apps.apple.com/br/app/soft-portaria/id6842463107';
const PORTARIA_URL = 'https://portaria.softdotpro.com/';
const SOFTOS_URL = 'https://softos.softdotpro.com/';

const ESTATICO = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('estatico');
const whatsLink = (msg: string) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  if (ESTATICO) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <Reveal className="max-w-3xl mx-auto text-center mb-14">
      <p className={`text-sm font-semibold tracking-[0.18em] uppercase mb-3 ${light ? 'text-sdblue' : 'text-sdblue-700'}`}>{eyebrow}</p>
      <h2 className={`text-3xl md:text-[2.6rem] leading-tight font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {text && <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-slate-300' : 'text-slate-600'}`}>{text}</p>}
    </Reveal>
  );
}

function StoreBadges({ dark = true }: { dark?: boolean }) {
  const cls = dark
    ? 'bg-black text-white border-white/15 hover:border-white/40'
    : 'bg-ink text-white border-ink hover:bg-black';
  return (
    <div className="flex flex-wrap gap-3">
      <a href={APPSTORE_URL} target="_blank" rel="noopener" className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 transition ${cls}`} aria-label="Baixar o Soft Portaria na App Store">
        <IconApple className="w-7 h-7" />
        <span className="leading-tight text-left"><span className="block text-[10px] opacity-80">Baixar na</span><span className="block text-base font-semibold">App Store</span></span>
      </a>
      <a href={PLAY_URL} target="_blank" rel="noopener" className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 transition ${cls}`} aria-label="Baixar o Soft Portaria no Google Play">
        <IconPlay className="w-6 h-6" />
        <span className="leading-tight text-left"><span className="block text-[10px] opacity-80">Disponível no</span><span className="block text-base font-semibold">Google Play</span></span>
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ dados */

const PRODUTOS = [
  {
    icon: IconBuilding, nome: 'Soft Portaria', tag: 'Condomínios',
    desc: 'Portaria e controle de acesso completos, do porteiro ao morador, com app próprio nas lojas.',
    itens: ['Interfone no celular e portaria remota', 'Reconhecimento facial, TAG e controles', 'Visitas, convites, encomendas e reservas', 'Ocorrências e assembleias digitais'],
    link: { href: '#app', txt: 'Conheça o app do morador' },
  },
  {
    icon: IconBot, nome: 'Gessie', tag: 'Inteligência artificial',
    desc: 'Portaria virtual com IA: atende o interfone por voz, identifica a visita e fala com o morador.',
    itens: ['Atendimento 24 h no interfone', 'Liga para o morador pelo app ou WhatsApp', 'Cadastro facial guiado pela conversa', 'Suporte ao usuário no WhatsApp'],
  },
  {
    icon: IconBriefcase, nome: 'SoftOS', tag: 'Gestão empresarial',
    desc: 'ERP para empresas de serviços: operação, pessoas e financeiro no mesmo lugar.',
    itens: ['Ordens de serviço e checklists', 'Ponto eletrônico com selfie, QR e facial', 'Escalas, banco de horas e folha', 'Financeiro, cobrança PIX/boleto, fiscal e frota'],
  },
  {
    icon: IconPhone, nome: 'Voice Pro', tag: 'Telefonia IP',
    desc: 'Central telefônica e interfonia em VoIP, integrada à portaria e aos interfones existentes.',
    itens: ['Ramais SIP para porteiros e unidades', 'Gateways para interfones analógicos', 'Chamadas para o app do morador', 'Filas e transferência de chamadas'],
  },
  {
    icon: IconCamera, nome: 'Soft Guard', tag: 'Monitoramento',
    desc: 'Monitoramento de câmeras com inteligência artificial e alertas automáticos para a central.',
    itens: ['Análise de vídeo em tempo real', 'Reconhecimento facial com aprendizado', 'Alertas para a central de monitoramento', 'Compatível com DVR/NVR via RTSP'],
  },
  {
    icon: IconChip, nome: 'Softbox', tag: 'Automação (IoT)',
    desc: 'Placa de automação conectada à nuvem para acionar portões, relés e equipamentos remotos.',
    itens: ['Acionamento remoto de relés', 'Gateway seguro para equipamentos da rede local', 'Conexão criptografada, sem IP fixo', 'Configuração com acesso físico à placa'],
  },
];

const APP_RECURSOS = [
  { t: 'Interfone no celular', d: 'Receba a chamada da portaria com toque de ligação, mesmo com o app fechado.' },
  { t: 'Portões e câmeras', d: 'Abra os acessos liberados e veja as câmeras do condomínio pelo app.' },
  { t: 'Visitas e convites', d: 'Autorize visitas e envie convite para o visitante cadastrar a própria face.' },
  { t: 'Encomendas', d: 'Aviso na hora em que a encomenda chega à portaria.' },
  { t: 'Reservas e ocorrências', d: 'Agende espaços comuns e registre ocorrências com fotos.' },
  { t: 'Assembleias digitais', d: 'Participe e vote pelo celular, com apuração e relatórios.' },
];

const INTEGRACOES = ['Hikvision', 'Control iD', 'Intelbras', 'Nice / Linear', 'DVR e NVR (RTSP)', 'SIP / VoIP', 'WhatsApp', 'PIX e boleto'];

const DIFERENCIAIS = [
  { icon: IconCloud, t: 'Nuvem com redundância', d: 'Servidor principal em nuvem, servidor de reserva sincronizado em tempo real e backup diário fora do ambiente.' },
  { icon: IconPlug, t: 'Integração de equipamentos', d: 'Faciais, controladoras, câmeras, interfones e telefonia conversando com o sistema, sem trocar o parque instalado.' },
  { icon: IconShield, t: 'Segurança e LGPD', d: 'Conexões criptografadas, acesso por perfil, registro de auditoria e política de privacidade publicada.' },
  { icon: IconHeadset, t: 'Suporte próximo', d: 'Atendimento humano com apoio de IA, implantação acompanhada de perto e treinamento da equipe.' },
  { icon: IconFace, t: 'Desenvolvimento próprio', d: 'Somos donos da tecnologia: as melhorias saem rápido e acompanham a rotina real de cada cliente.' },
  { icon: IconBot, t: 'IA aplicada ao dia a dia', d: 'Inteligência artificial onde ela resolve: no interfone, no suporte, nas câmeras e no reconhecimento facial.' },
];

const PASSOS = [
  { n: '01', t: 'Diagnóstico', d: 'Visitamos a operação, levantamos equipamentos, fluxos e o que precisa mudar.' },
  { n: '02', t: 'Implantação', d: 'Configuramos o sistema, integramos os equipamentos e importamos os cadastros.' },
  { n: '03', t: 'Treinamento', d: 'Capacitamos porteiros, gestores e síndicos, e orientamos os moradores no app.' },
  { n: '04', t: 'Acompanhamento', d: 'Monitoramento contínuo, suporte e evolução do sistema junto com você.' },
];

const PUBLICOS = [
  { t: 'Condomínios e síndicos', d: 'Portaria presencial, remota ou híbrida, com o morador no centro.' },
  { t: 'Administradoras', d: 'Vários condomínios num só painel, com administradores por condomínio.' },
  { t: 'Empresas de portaria e segurança', d: 'Central de atendimento remoto, monitoramento e gestão de equipes.' },
  { t: 'Empresas de serviços', d: 'Ordens de serviço, ponto e financeiro integrados no SoftOS.' },
];

/* ------------------------------------------------------------- componentes */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  const solid = scrolled || open;
  const links = [
    ['#solucoes', 'Soluções'], ['#app', 'Aplicativo'], ['#diferenciais', 'Diferenciais'], ['#como-funciona', 'Como funciona'], ['#contato', 'Contato'],
  ];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-ink/95 backdrop-blur border-b border-white/10 shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 h-[72px] flex items-center justify-between">
        <a href="#topo" className="flex items-center gap-3" aria-label="Softdotpro, início">
          <LogoMark className="w-10 h-10" />
          <span className="text-white text-xl font-extrabold tracking-tight">soft<span className="text-sdblue">.</span>pro</span>
        </a>
        <nav className="hidden lg:flex items-center gap-8 text-[15px] text-slate-300">
          {links.map(([h, t]) => <a key={h} href={h} className="hover:text-white transition">{t}</a>)}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <div className="relative group">
            <button className="text-[15px] text-slate-300 hover:text-white px-3 py-2">Área do cliente ▾</button>
            <div className="absolute right-0 top-full pt-2 hidden group-hover:block group-focus-within:block">
              <div className="w-60 rounded-xl bg-white shadow-2xl ring-1 ring-black/5 p-2">
                <a href={PORTARIA_URL} className="block rounded-lg px-3 py-2.5 hover:bg-slate-50"><span className="block font-semibold text-ink">Soft Portaria</span><span className="text-xs text-slate-500">Portaria, administradores e síndicos</span></a>
                <a href={SOFTOS_URL} className="block rounded-lg px-3 py-2.5 hover:bg-slate-50"><span className="block font-semibold text-ink">SoftOS</span><span className="text-xs text-slate-500">Gestão da empresa e ponto</span></a>
              </div>
            </div>
          </div>
          <a href={whatsLink('Olá! Gostaria de falar com um especialista da Softdotpro.')} target="_blank" rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sdblue to-sdgreen px-5 py-2.5 text-[15px] font-semibold text-ink shadow-lg shadow-sdblue/20 hover:brightness-110 transition">
            Fale com um especialista
          </a>
        </div>
        <button className="lg:hidden text-white p-2" onClick={() => setOpen(!open)} aria-label="Abrir menu" aria-expanded={open}>
          <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2}>{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-white/10 px-6 pb-6 pt-2 space-y-1">
          {links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 text-slate-200 border-b border-white/5">{t}</a>)}
          <a href={PORTARIA_URL} className="block py-3 text-slate-200 border-b border-white/5">Entrar no Soft Portaria</a>
          <a href={SOFTOS_URL} className="block py-3 text-slate-200 border-b border-white/5">Entrar no SoftOS</a>
          <a href={whatsLink('Olá! Gostaria de falar com um especialista da Softdotpro.')} target="_blank" rel="noopener" className="mt-4 block text-center rounded-full bg-gradient-to-r from-sdblue to-sdgreen px-5 py-3 font-semibold text-ink">Fale com um especialista</a>
        </div>
      )}
    </header>
  );
}

function PhoneMock() {
  return (
    <div className="relative mx-auto w-[270px] sm:w-[300px]">
      <div className="absolute -inset-10 bg-gradient-to-tr from-sdblue/30 to-sdgreen/20 blur-3xl rounded-full" />
      <div className="relative rounded-[2.6rem] border-[10px] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden aspect-[9/19]">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-10" />
        <div className="h-full bg-gradient-to-b from-[#0e2a3d] via-[#0b1d2c] to-[#07121c] flex flex-col items-center px-6 pt-16 pb-10 text-white">
          <p className="text-xs tracking-widest uppercase text-sdgreen">Chamada da portaria</p>
          <div className="mt-6 w-20 h-20 rounded-full bg-white/10 grid place-items-center ring-4 ring-sdblue/30 animate-pulse-slow">
            <IconBuilding className="w-9 h-9 text-sdblue" />
          </div>
          <p className="mt-5 text-xl font-bold">Portaria Torre A</p>
          <p className="text-sm text-slate-400">Visitante aguardando</p>
          <div className="mt-6 w-full rounded-2xl bg-white/5 border border-white/10 p-3 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-500 to-slate-700" />
              <div>
                <p className="text-sm font-semibold">Entrega de mercado</p>
                <p className="text-xs text-slate-400">Apto 1203 · agora</p>
              </div>
            </div>
          </div>
          <div className="mt-auto w-full grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-red-500 grid place-items-center shadow-lg shadow-red-500/30"><IconPhone className="w-6 h-6 rotate-[135deg]" /></div>
              <p className="mt-2 text-xs text-slate-400">Recusar</p>
            </div>
            <div className="text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-emerald-500 grid place-items-center shadow-lg shadow-emerald-500/30"><IconPhone className="w-6 h-6" /></div>
              <p className="mt-2 text-xs text-slate-400">Atender</p>
            </div>
          </div>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 }}
        className="absolute -right-6 sm:-right-16 top-24 rounded-2xl bg-white shadow-2xl px-4 py-3 flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 grid place-items-center"><IconCheck className="w-5 h-5" /></span>
        <span className="text-sm"><b className="block text-ink">Portão liberado</b><span className="text-slate-500 text-xs">Garagem · 14:32</span></span>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }}
        className="absolute -left-6 sm:-left-20 bottom-28 rounded-2xl bg-white shadow-2xl px-4 py-3 flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-sky-100 text-sky-600 grid place-items-center"><IconFace className="w-5 h-5" /></span>
        <span className="text-sm"><b className="block text-ink">Acesso facial</b><span className="text-slate-500 text-xs">Entrada social</span></span>
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-grid opacity-[0.07]" />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-sdblue/20 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-sdgreen/10 blur-[120px]" />
      <div className="relative container mx-auto px-6 pt-36 pb-24 md:pt-44 md:pb-32 grid lg:grid-cols-[1.15fr_1fr] gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-slate-300">
            <span className="w-2 h-2 rounded-full bg-sdgreen" /> Portaria, acesso, gestão e IA numa só empresa
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-[1.08] tracking-tight">
            Tecnologia que deixa seu condomínio e sua empresa <span className="text-gradient">mais seguros e eficientes</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl">
            A Softdotpro desenvolve e opera sistemas de portaria, controle de acesso, telefonia, monitoramento e gestão,
            integrados aos equipamentos que você já tem e com atendimento por inteligência artificial.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href={whatsLink('Olá! Quero agendar uma demonstração dos sistemas da Softdotpro.')} target="_blank" rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sdblue to-sdgreen px-7 py-3.5 font-semibold text-ink shadow-xl shadow-sdblue/25 hover:brightness-110 transition">
              Agendar demonstração <IconArrow className="w-5 h-5" />
            </a>
            <a href="#solucoes" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition">
              Ver soluções
            </a>
          </div>
          <div className="mt-12">
            <p className="text-sm text-slate-400 mb-3">App do morador Soft Portaria</p>
            <StoreBadges />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="py-6">
          <PhoneMock />
        </motion.div>
      </div>
      <div className="relative border-t border-white/10 bg-white/[0.03]">
        <div className="container mx-auto px-6 py-7 flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
          <p className="text-sm text-slate-400 shrink-0">Integração com</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-slate-200 font-semibold">
            {INTEGRACOES.map((i) => <span key={i} className="opacity-80">{i}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Solucoes() {
  return (
    <section id="solucoes" className="py-24 md:py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionTitle eyebrow="Soluções" title="Um ecossistema completo, feito para funcionar junto"
          text="Cada sistema resolve uma parte da operação e todos conversam entre si: a portaria chama o morador, a IA atende o interfone, a central monitora as câmeras e a gestão acompanha tudo." />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PRODUTOS.map((p, i) => (
            <Reveal key={p.nome} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-sdblue/40 transition duration-300 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sdblue/15 to-sdgreen/20 text-sdblue-700 grid place-items-center group-hover:scale-105 transition">
                    <p.icon className="w-7 h-7" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 rounded-full px-3 py-1">{p.tag}</span>
                </div>
                <h3 className="mt-6 text-2xl font-bold text-ink">{p.nome}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{p.desc}</p>
                <ul className="mt-6 space-y-2.5 text-[15px] text-slate-700">
                  {p.itens.map((it) => (
                    <li key={it} className="flex gap-2.5"><IconCheck className="w-5 h-5 shrink-0 text-emerald-500 mt-0.5" />{it}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  {p.link ? (
                    <a href={p.link.href} className="inline-flex items-center gap-1.5 font-semibold text-sdblue-700 hover:gap-2.5 transition-all">{p.link.txt} <IconArrow className="w-4 h-4" /></a>
                  ) : (
                    <a href={whatsLink(`Olá! Quero saber mais sobre o ${p.nome}.`)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 font-semibold text-sdblue-700 hover:gap-2.5 transition-all">Quero saber mais <IconArrow className="w-4 h-4" /></a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function App_() {
  return (
    <section id="app" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] uppercase mb-3 text-sdblue-700">App do morador</p>
          <h2 className="text-3xl md:text-[2.6rem] leading-tight font-extrabold tracking-tight text-ink">O condomínio inteiro na palma da mão</h2>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            O app Soft Portaria é gratuito para os moradores dos condomínios atendidos. Ele toca como uma ligação quando a
            portaria chama e reúne no celular tudo o que antes dependia de interfone, papel e grupo de WhatsApp.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-7">
            {APP_RECURSOS.map((r) => (
              <div key={r.t} className="flex gap-3">
                <span className="mt-1 w-6 h-6 shrink-0 rounded-full bg-emerald-50 text-emerald-600 grid place-items-center"><IconCheck className="w-4 h-4" /></span>
                <div><h3 className="font-bold text-ink">{r.t}</h3><p className="mt-1 text-[15px] text-slate-600 leading-relaxed">{r.d}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-10"><StoreBadges dark={false} /></div>
          <p className="mt-4 text-sm text-slate-500">O acesso é liberado pelo condomínio. Para levar o Soft Portaria ao seu, <a className="underline hover:text-ink" href={whatsLink('Olá! Quero levar o Soft Portaria para o meu condomínio.')} target="_blank" rel="noopener">fale com a gente</a>.</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative rounded-[2.5rem] bg-ink p-10 md:p-14 overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-[0.08]" />
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sdblue/30 blur-[90px]" />
            <div className="relative grid grid-cols-2 gap-4 text-white">
              {[
                { i: IconPhone, t: 'Chamada com toque', d: 'Funciona com o app fechado' },
                { i: IconFace, t: 'Facial do visitante', d: 'Cadastro por link de convite' },
                { i: IconCamera, t: 'Câmeras ao vivo', d: 'As liberadas para você' },
                { i: IconShield, t: 'Portões com segurança', d: 'Confirmação na tela' },
              ].map((c) => (
                <div key={c.t} className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                  <c.i className="w-7 h-7 text-sdblue" />
                  <p className="mt-4 font-bold">{c.t}</p>
                  <p className="mt-1 text-sm text-slate-400">{c.d}</p>
                </div>
              ))}
            </div>
            <div className="relative mt-6 rounded-2xl bg-gradient-to-r from-sdblue to-sdgreen p-[1px]">
              <div className="rounded-2xl bg-ink px-6 py-5 flex items-center gap-4">
                <LogoMark className="w-12 h-12 shrink-0" />
                <div className="text-white"><p className="font-bold">Soft Portaria</p><p className="text-sm text-slate-400">Android e iPhone · gratuito para moradores</p></div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Gessie() {
  return (
    <section className="relative py-24 md:py-32 bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.06]" />
      <div className="absolute top-1/2 -translate-y-1/2 -left-40 w-[520px] h-[520px] rounded-full bg-sdgreen/10 blur-[130px]" />
      <div className="relative container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <Reveal className="order-2 lg:order-1">
          <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 md:p-8 space-y-4 font-[450]">
            {[
              { who: 'Visitante', txt: 'Boa tarde, vim entregar uma encomenda no 1203.', me: false },
              { who: 'Gessie', txt: 'Boa tarde! Vou avisar o morador do 1203 agora. Só um instante, por favor.', me: true },
              { who: 'Gessie → morador', txt: 'Tem uma entrega para você na portaria. Posso liberar a entrada?', me: true },
              { who: 'Morador', txt: 'Pode liberar!', me: false },
              { who: 'Gessie', txt: 'Liberado. O portão vai abrir, pode entrar.', me: true },
            ].map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 * i }}
                className={`max-w-[85%] ${m.me ? 'ml-auto text-right' : ''}`}>
                <p className="text-xs text-slate-500 mb-1">{m.who}</p>
                <p className={`inline-block rounded-2xl px-4 py-3 text-[15px] text-left ${m.me ? 'bg-gradient-to-r from-sdblue/90 to-sdgreen/80 text-ink' : 'bg-white/10 text-slate-100'}`}>{m.txt}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <p className="text-sm font-semibold tracking-[0.18em] uppercase mb-3 text-sdgreen">Gessie · portaria virtual com IA</p>
          <h2 className="text-3xl md:text-[2.6rem] leading-tight font-extrabold tracking-tight">Uma atendente que nunca dorme, nem deixa o visitante esperando</h2>
          <p className="mt-5 text-lg text-slate-300 leading-relaxed">
            A Gessie atende o interfone por voz, entende o que o visitante precisa, consulta o cadastro do condomínio e
            chama o morador pelo app ou pelo WhatsApp. Quando o caso pede uma pessoa, ela transfere para a central.
          </p>
          <ul className="mt-8 space-y-3 text-slate-200">
            {['Atendimento 24 horas, com voz natural em português', 'Decisão do morador em segundos, com registro de tudo', 'Transferência para o porteiro ou a central quando necessário', 'Reduz custo de portaria sem perder o controle'].map((t) => (
              <li key={t} className="flex gap-3"><IconCheck className="w-5 h-5 text-sdgreen shrink-0 mt-0.5" />{t}</li>
            ))}
          </ul>
          <a href={whatsLink('Olá! Quero conhecer a Gessie, a portaria virtual com IA.')} target="_blank" rel="noopener"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-ink hover:bg-slate-100 transition">
            Ver a Gessie funcionando <IconArrow className="w-5 h-5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Diferenciais() {
  return (
    <section id="diferenciais" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <SectionTitle eyebrow="Por que a Softdotpro" title="Infraestrutura séria para uma operação que não pode parar"
          text="Portaria e controle de acesso funcionam 24 horas. Por isso cuidamos de cada camada: dos servidores aos equipamentos instalados no condomínio." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 rounded-3xl overflow-hidden border border-slate-200">
          {DIFERENCIAIS.map((d, i) => (
            <Reveal key={d.t} delay={(i % 3) * 0.06} className="bg-white p-9 hover:bg-slate-50 transition">
              <d.icon className="w-9 h-9 text-sdblue-700" />
              <h3 className="mt-5 text-xl font-bold text-ink">{d.t}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{d.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComoFunciona() {
  return (
    <section id="como-funciona" className="py-24 md:py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionTitle eyebrow="Como funciona" title="Da primeira visita ao suporte do dia a dia" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PASSOS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <div className="relative h-full rounded-3xl bg-white border border-slate-200 p-8">
                <span className="text-5xl font-extrabold text-gradient">{p.n}</span>
                <h3 className="mt-4 text-xl font-bold text-ink">{p.t}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-20 grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.18em] uppercase mb-3 text-sdblue-700">Para quem</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-ink leading-tight">Soluções para quem cuida de pessoas, patrimônio e operação</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {PUBLICOS.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="font-bold text-ink text-lg">{p.t}</h3>
                  <p className="mt-2 text-slate-600">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#062c3d] via-ink to-[#0b2a22] px-8 py-16 md:px-16 md:py-20 text-center text-white">
            <div className="absolute inset-0 bg-grid opacity-[0.07]" />
            <div className="relative max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">Vamos modernizar a sua portaria?</h2>
              <p className="mt-5 text-lg text-slate-300">Agende uma demonstração sem compromisso. Mostramos o sistema funcionando e montamos uma proposta para a sua realidade.</p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a href={whatsLink('Olá! Quero agendar uma demonstração dos sistemas da Softdotpro.')} target="_blank" rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sdblue to-sdgreen px-8 py-4 font-semibold text-ink shadow-xl shadow-sdblue/25 hover:brightness-110 transition">
                  <IconWhats className="w-5 h-5" /> Falar no WhatsApp
                </a>
                <a href="#contato" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 font-semibold hover:bg-white/10 transition">Enviar mensagem</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contato() {
  const vazio = { nome: '', empresa: '', telefone: '', interesse: '', mensagem: '' };
  const [f, setF] = useState(vazio);
  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [e.target.name]: e.target.value });
  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const linhas = [
      `Olá! Meu nome é ${f.nome}.`,
      f.empresa && `Condomínio/empresa: ${f.empresa}`,
      f.telefone && `Telefone: ${f.telefone}`,
      `Interesse: ${f.interesse}`,
      f.mensagem && `\n${f.mensagem}`,
    ].filter(Boolean).join('\n');
    window.open(whatsLink(linhas), '_blank', 'noopener');
  };
  const campo = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sdblue/50 focus:border-sdblue transition';
  return (
    <section id="contato" className="py-24 md:py-32 bg-slate-50">
      <div className="container mx-auto px-6 grid lg:grid-cols-[1fr_1.2fr] gap-14">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.18em] uppercase mb-3 text-sdblue-700">Contato</p>
          <h2 className="text-3xl md:text-[2.6rem] leading-tight font-extrabold tracking-tight text-ink">Fale com a nossa equipe</h2>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">Comercial, implantação ou suporte: respondemos em até 1 dia útil, normalmente bem antes.</p>
          <div className="mt-10 space-y-5">
            <a href={whatsLink('Olá! Vim pelo site da Softdotpro.')} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-2xl bg-white border border-slate-200 p-5 hover:border-emerald-400 transition">
              <span className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 grid place-items-center"><IconWhats className="w-6 h-6" /></span>
              <span><span className="block text-sm text-slate-500">WhatsApp e telefone</span><span className="block text-lg font-bold text-ink">{WHATS_TXT}</span></span>
            </a>
            <a href="mailto:contato@softdotpro.com" className="flex items-center gap-4 rounded-2xl bg-white border border-slate-200 p-5 hover:border-sdblue transition">
              <span className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 grid place-items-center"><IconBriefcase className="w-6 h-6" /></span>
              <span><span className="block text-sm text-slate-500">Comercial</span><span className="block text-lg font-bold text-ink">contato@softdotpro.com</span></span>
            </a>
            <a href="mailto:suporte@softdotpro.com" className="flex items-center gap-4 rounded-2xl bg-white border border-slate-200 p-5 hover:border-sdblue transition">
              <span className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 grid place-items-center"><IconHeadset className="w-6 h-6" /></span>
              <span><span className="block text-sm text-slate-500">Suporte aos usuários dos apps</span><span className="block text-lg font-bold text-ink">suporte@softdotpro.com</span></span>
            </a>
          </div>
          <p className="mt-8 text-sm text-slate-500">Atendimento comercial de segunda a sexta, das 9h às 18h. Monitoramento dos sistemas 24 horas.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={enviar} className="rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/60 p-8 md:p-10">
            <h3 className="text-xl font-bold text-ink">Solicite uma proposta</h3>
            <p className="mt-1 text-sm text-slate-500">Ao enviar, a conversa abre no WhatsApp com os dados preenchidos.</p>
            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <label className="sm:col-span-1"><span className="sr-only">Nome</span><input name="nome" value={f.nome} onChange={set} required placeholder="Seu nome" className={campo} /></label>
              <label className="sm:col-span-1"><span className="sr-only">Telefone</span><input name="telefone" value={f.telefone} onChange={set} placeholder="Telefone ou WhatsApp" className={campo} /></label>
              <label className="sm:col-span-2"><span className="sr-only">Condomínio ou empresa</span><input name="empresa" value={f.empresa} onChange={set} placeholder="Condomínio ou empresa" className={campo} /></label>
              <label className="sm:col-span-2"><span className="sr-only">Interesse</span>
                <select name="interesse" value={f.interesse} onChange={set} required className={campo}>
                  <option value="">Qual solução interessa?</option>
                  {PRODUTOS.map((p) => <option key={p.nome}>{p.nome}</option>)}
                  <option>Projeto completo / não sei ainda</option>
                </select>
              </label>
              <label className="sm:col-span-2"><span className="sr-only">Mensagem</span><textarea name="mensagem" value={f.mensagem} onChange={set} rows={4} placeholder="Conte um pouco sobre a sua necessidade (número de unidades, equipamentos, tipo de portaria...)" className={campo} /></label>
            </div>
            <button type="submit" className="mt-6 w-full inline-flex justify-center items-center gap-2 rounded-xl bg-gradient-to-r from-sdblue to-sdgreen px-6 py-4 font-semibold text-ink shadow-lg shadow-sdblue/20 hover:brightness-110 transition">
              <IconWhats className="w-5 h-5" /> Enviar pelo WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-slate-400">
      <div className="container mx-auto px-6 py-16 grid md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="w-10 h-10" />
            <span className="text-white text-xl font-extrabold tracking-tight">soft<span className="text-sdblue">.</span>pro</span>
          </div>
          <p className="mt-5 max-w-sm leading-relaxed">Software, automação e integração de equipamentos para condomínios, administradoras e empresas de serviços.</p>
          <div className="mt-6"><StoreBadges /></div>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Soluções</p>
          <ul className="space-y-2.5">{PRODUTOS.map((p) => <li key={p.nome}><a href="#solucoes" className="hover:text-white transition">{p.nome}</a></li>)}</ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Acesso</p>
          <ul className="space-y-2.5">
            <li><a href={PORTARIA_URL} className="hover:text-white transition">Entrar no Soft Portaria</a></li>
            <li><a href={SOFTOS_URL} className="hover:text-white transition">Entrar no SoftOS</a></li>
            <li><a href={APPSTORE_URL} target="_blank" rel="noopener" className="hover:text-white transition">App para iPhone</a></li>
            <li><a href={PLAY_URL} target="_blank" rel="noopener" className="hover:text-white transition">App para Android</a></li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Institucional</p>
          <ul className="space-y-2.5">
            <li><a href="https://portaria.softdotpro.com/portaria/privacidade/" className="hover:text-white transition">Política de privacidade</a></li>
            <li><a href="https://portaria.softdotpro.com/portaria/termos/" className="hover:text-white transition">Termos de uso</a></li>
            <li><a href="https://portaria.softdotpro.com/portaria/excluir-conta/" className="hover:text-white transition">Excluir minha conta</a></li>
            <li><a href="#contato" className="hover:text-white transition">Contato</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row gap-2 justify-between text-sm">
          <p>&copy; {new Date().getFullYear()} Softdotpro. Todos os direitos reservados.</p>
          <p>57.193.694 SHELLINGTON RAFAEL TOMAZ DE CASTRO · CNPJ 57.193.694/0001-48 · Maceió/AL</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion={ESTATICO ? 'always' : 'user'}><div className="min-h-screen font-sans text-ink bg-white antialiased">
      <Header />
      <main>
        <Hero />
        <Solucoes />
        <App_ />
        <Gessie />
        <Diferenciais />
        <ComoFunciona />
        <CTA />
        <Contato />
      </main>
      <Footer />
      <a href={whatsLink('Olá! Vim pelo site da Softdotpro.')} target="_blank" rel="noopener" aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-xl shadow-black/20 hover:scale-105 transition">
        <IconWhats className="w-7 h-7" />
      </a>
    </div></MotionConfig>
  );
}
