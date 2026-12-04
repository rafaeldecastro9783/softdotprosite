import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  LogoMark, IconBuilding, IconBot, IconBriefcase, IconPhone, IconCamera, IconChip, IconCheck, IconArrow,
  IconShield, IconCloud, IconHeadset, IconPlug, IconFace, IconWhats, IconApple, IconPlay,
  IconPackage, IconDoor, IconCalendar, IconVote, IconClock, IconChart, IconLock, IconPlus, IconWave,
} from './icons';

/* ------------------------------------------------------------------ constantes */

const WHATS = '5581999493640';
const WHATS_TXT = '(81) 99949-3640';
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.softdotpro.portaria';
const APPSTORE_URL = 'https://apps.apple.com/br/app/soft-portaria/id6842463107';
const PORTARIA_URL = 'https://portaria.softdotpro.com/';
const SOFTOS_URL = 'https://softos.softdotpro.com/';

const ESTATICO = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('estatico');
const whatsLink = (msg: string) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
const MSG_DEMO = 'Olá! Quero agendar uma demonstração dos sistemas da Softdotpro.';

type Ic = React.ComponentType<{ className?: string }>;

/* ------------------------------------------------------------------ utilitários */

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  if (ESTATICO) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}>
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[13px] font-semibold tracking-wide ${light ? 'bg-white/[0.07] text-sdblue ring-1 ring-white/10' : 'bg-sdblue/10 text-sdblue-700 ring-1 ring-sdblue/20'}`}>
      {children}
    </span>
  );
}

function Heading({ eyebrow, title, text, light = false, center = true }: { eyebrow: string; title: React.ReactNode; text?: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl mb-16`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-5 text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.06] font-extrabold tracking-[-0.035em] ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {text && <p className={`mt-6 text-lg md:text-xl leading-relaxed ${light ? 'text-slate-400' : 'text-slate-600'}`}>{text}</p>}
    </Reveal>
  );
}

function BtnPrimary({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener"
      className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-ink shadow-[0_0_0_1px_rgba(255,255,255,.2),0_8px_30px_rgba(3,198,240,.35)] hover:shadow-[0_0_0_1px_rgba(255,255,255,.4),0_8px_40px_rgba(3,198,240,.55)] transition">
      {children}<IconArrow className="w-4 h-4 group-hover:translate-x-0.5 transition" />
    </a>
  );
}

function StoreBadges() {
  const cls = 'bg-white/[0.06] text-white ring-1 ring-white/15 hover:bg-white/[0.12]';
  return (
    <div className="flex flex-wrap gap-3">
      <a href={APPSTORE_URL} target="_blank" rel="noopener" className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 backdrop-blur transition ${cls}`} aria-label="Baixar o Soft Portaria na App Store">
        <IconApple className="w-7 h-7" />
        <span className="leading-tight text-left"><span className="block text-[10px] opacity-70">Baixar na</span><span className="block text-[15px] font-semibold">App Store</span></span>
      </a>
      <a href={PLAY_URL} target="_blank" rel="noopener" className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 backdrop-blur transition ${cls}`} aria-label="Baixar o Soft Portaria no Google Play">
        <IconPlay className="w-6 h-6" />
        <span className="leading-tight text-left"><span className="block text-[10px] opacity-70">Disponível no</span><span className="block text-[15px] font-semibold">Google Play</span></span>
      </a>
    </div>
  );
}

/** Janela de navegador para as telas ilustrativas dos sistemas. */
function BrowserFrame({ url, children, className = '' }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-[#0d1a2b] ring-1 ring-white/10 shadow-[0_40px_120px_-20px_rgba(0,0,0,.7)] overflow-hidden ${className}`}>
      <div className="flex items-center gap-2 px-4 h-10 border-b border-white/[0.07] bg-white/[0.02]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" /><span className="w-3 h-3 rounded-full bg-[#febc2e]" /><span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <div className="ml-4 flex-1 max-w-sm h-6 rounded-md bg-white/[0.05] text-[11px] text-slate-400 flex items-center gap-1.5 px-3">
          <IconLock className="w-3 h-3" />{url}
        </div>
      </div>
      {children}
    </div>
  );
}

function Tag({ tone = 'ok', children }: { tone?: 'ok' | 'info' | 'warn'; children: React.ReactNode }) {
  const c = { ok: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20', info: 'bg-sky-400/10 text-sky-300 ring-sky-400/20', warn: 'bg-amber-400/10 text-amber-300 ring-amber-400/20' }[tone];
  return <span className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${c}`}>{children}</span>;
}

/* ------------------------------------------------------------------ dados */

type Linha = { i: Ic; t: string; s: string; tag: string; tone?: 'ok' | 'info' | 'warn' };

const PRODUTOS: {
  id: string; nome: string; tag: string; icon: Ic;
  titulo: string; desc: string; itens: string[]; url: string; kpis: [string, string][]; linhas: Linha[]; link?: string;
}[] = [
  {
    id: 'portaria', nome: 'Soft Portaria', tag: 'Portaria e acesso', icon: IconBuilding,
    titulo: 'A portaria inteira em um só sistema',
    desc: 'Porteiro, administração, síndico e morador conectados. Controle de acesso por facial, TAG e controle remoto, interfone no celular e portaria remota, com app próprio nas lojas.',
    itens: ['Guarita com acessos em tempo real', 'Facial, TAG, placa e controles', 'Visitas, convites, encomendas e reservas', 'Ocorrências e assembleias digitais'],
    url: 'portaria.softdotpro.com/guarita', link: '#app',
    kpis: [['248', 'Acessos hoje'], ['12', 'Visitas previstas'], ['7', 'Encomendas']],
    linhas: [
      { i: IconFace, t: 'Facial · Entrada social', s: 'Morador · Bloco A 1203', tag: 'Liberado' },
      { i: IconDoor, t: 'TAG · Portão garagem', s: 'Veículo · Bloco B 504', tag: 'Liberado' },
      { i: IconPhone, t: 'Interfone · Visitante', s: 'Chamando o app do morador', tag: 'Em chamada', tone: 'info' },
      { i: IconPackage, t: 'Encomenda recebida', s: 'Bloco C 302 · aviso enviado', tag: 'Avisado', tone: 'info' },
    ],
  },
  {
    id: 'gessie', nome: 'Gessie', tag: 'Portaria virtual com IA', icon: IconBot,
    titulo: 'Inteligência artificial atendendo o interfone',
    desc: 'A Gessie conversa com o visitante por voz, consulta o cadastro, chama o morador pelo app ou WhatsApp e libera com a autorização dele. Quando precisa, transfere para a central.',
    itens: ['Atendimento 24 horas, em português', 'Chama o morador pelo app ou WhatsApp', 'Cadastro facial guiado pela conversa', 'Transferência para porteiro ou central'],
    url: 'gessie · atendimentos', link: '#gessie',
    kpis: [['24 h', 'Em atendimento'], ['Voz', 'Natural'], ['App', '+ WhatsApp']],
    linhas: [
      { i: IconWave, t: 'Visitante no interfone', s: '"Entrega para o 1203"', tag: 'Ouvindo', tone: 'info' },
      { i: IconBot, t: 'Gessie consultou o cadastro', s: 'Bloco A 1203 · 2 moradores', tag: 'Ok' },
      { i: IconPhone, t: 'Pedido enviado ao morador', s: 'Pelo app, com toque de chamada', tag: 'Aguardando', tone: 'warn' },
      { i: IconCheck, t: 'Morador autorizou', s: 'Portão aberto pela Gessie', tag: 'Liberado' },
    ],
  },
  {
    id: 'softos', nome: 'SoftOS', tag: 'Gestão empresarial', icon: IconBriefcase,
    titulo: 'ERP completo para empresas de serviços',
    desc: 'Operação, pessoas e financeiro no mesmo lugar: ordens de serviço, ponto eletrônico com selfie e reconhecimento facial, escalas, folha, cobrança, fiscal e frota.',
    itens: ['Ordens de serviço e checklists', 'Ponto com selfie, QR Code e facial', 'Escalas, banco de horas e folha', 'Cobrança PIX/boleto, fiscal e frota'],
    url: 'softos.softdotpro.com/ponto', link: SOFTOS_URL,
    kpis: [['98%', 'Batidas no dia'], ['14', 'OS abertas'], ['R$', 'Cobrança em dia']],
    linhas: [
      { i: IconClock, t: 'Entrada 06:58 · selfie', s: 'Posto Torre Norte · no local', tag: 'Registrado' },
      { i: IconBriefcase, t: 'OS #1042 · manutenção', s: 'Checklist 8/8 concluído', tag: 'Concluída' },
      { i: IconCalendar, t: 'Escala 12x36 · noturno', s: 'Banco de horas atualizado', tag: 'Ok' },
      { i: IconChart, t: 'Cobrança do mês', s: 'PIX e boleto enviados', tag: 'Em dia', tone: 'info' },
    ],
  },
  {
    id: 'voicepro', nome: 'Voice Pro', tag: 'Telefonia IP', icon: IconPhone,
    titulo: 'Telefonia e interfonia em VoIP',
    desc: 'Central telefônica em nuvem que liga portaria, apartamentos e app do morador, aproveitando interfones analógicos por meio de gateways.',
    itens: ['Ramais SIP para porteiros e unidades', 'Gateways para interfones analógicos', 'Chamadas direto para o app do morador', 'Filas e transferência de chamadas'],
    url: 'voicepro · ramais',
    kpis: [['SIP', 'Ramais'], ['FXS', 'Analógico'], ['App', 'Chamadas']],
    linhas: [
      { i: IconPhone, t: 'Ramal 1000 · Portaria', s: 'Registrado', tag: 'Online' },
      { i: IconPhone, t: 'Gateway analógico · Blocos 06–11', s: 'Interfones existentes', tag: 'Online' },
      { i: IconHeadset, t: 'Chamada portaria → 1203', s: 'Encaminhada ao app', tag: 'Em chamada', tone: 'info' },
      { i: IconWave, t: 'Fila da central', s: '0 chamadas aguardando', tag: 'Livre' },
    ],
  },
  {
    id: 'softguard', nome: 'Soft Guard', tag: 'Monitoramento com IA', icon: IconCamera,
    titulo: 'Câmeras que entendem o que estão vendo',
    desc: 'Monitoramento de câmeras com análise por inteligência artificial e reconhecimento facial com aprendizado, gerando alertas para a central.',
    itens: ['Análise de vídeo em tempo real', 'Reconhecimento facial com aprendizado', 'Alertas para a central de monitoramento', 'Compatível com DVR/NVR via RTSP'],
    url: 'softguard · central',
    kpis: [['IA', 'Em tempo real'], ['RTSP', 'DVR/NVR'], ['24 h', 'Monitorado']],
    linhas: [
      { i: IconCamera, t: 'Câmera 04 · Garagem', s: 'Pessoa identificada', tag: 'Conhecida' },
      { i: IconFace, t: 'Câmera 01 · Hall', s: 'Rosto não cadastrado', tag: 'Alerta', tone: 'warn' },
      { i: IconCamera, t: 'Câmera 07 · Perímetro', s: 'Sem movimento', tag: 'Normal' },
      { i: IconShield, t: 'Alerta enviado à central', s: 'Operador notificado', tag: 'Tratando', tone: 'info' },
    ],
  },
  {
    id: 'softbox', nome: 'Softbox', tag: 'Automação IoT', icon: IconChip,
    titulo: 'Automação conectada à nuvem, sem IP fixo',
    desc: 'Placa própria que aciona portões, relés e bombas pela nuvem e serve de ponte segura para equipamentos da rede local do cliente.',
    itens: ['Acionamento remoto de relés', 'Ponte segura para a rede local', 'Conexão criptografada de saída', 'Configuração só com acesso físico'],
    url: 'softbox · placas',
    kpis: [['TLS', 'Criptografado'], ['Relés', 'Remotos'], ['Sem', 'IP fixo']],
    linhas: [
      { i: IconChip, t: 'Placa SB-07 · Casa de bombas', s: 'Conectada à nuvem', tag: 'Online' },
      { i: IconPlug, t: 'Relé 1 · Bomba d’água', s: 'Ligado às 05:30', tag: 'Ligado' },
      { i: IconDoor, t: 'Relé 2 · Portão de serviço', s: 'Pulso de 2 s', tag: 'Acionado', tone: 'info' },
      { i: IconLock, t: 'Túnel para controladora', s: 'Destino autorizado na placa', tag: 'Seguro' },
    ],
  },
];

const INTEGRACOES = ['Hikvision', 'Control iD', 'Intelbras', 'Nice', 'Linear', 'DVR / NVR', 'RTSP', 'SIP', 'Asterisk', 'WhatsApp', 'PIX', 'Boleto'];

const FAQ: [string, string][] = [
  ['Preciso trocar os equipamentos do condomínio?', 'Na maioria dos casos, não. Integramos leitores faciais, controladoras, câmeras e interfones das principais marcas, como Hikvision, Control iD, Intelbras e Nice/Linear. No diagnóstico dizemos o que pode ser aproveitado.'],
  ['O app do morador é pago?', 'Não. O app Soft Portaria é gratuito para os moradores, no Android e no iPhone. Quem contrata é o condomínio ou a administradora, e o acesso de cada morador é liberado pelo condomínio.'],
  ['A Gessie substitui o porteiro?', 'Ela pode atender sozinha ou trabalhar junto com a equipe. A Gessie resolve o atendimento do dia a dia no interfone e transfere para o porteiro ou para a central quando o caso pede uma pessoa.'],
  ['Posso contratar só um dos sistemas?', 'Sim. Os sistemas são independentes e se integram quando usados juntos. Você pode começar pela portaria, pelo SoftOS ou pela telefonia e crescer depois.'],
  ['Como ficam a segurança e a privacidade dos dados?', 'Os sistemas rodam em nuvem com servidor de reserva sincronizado em tempo real e backup diário fora do ambiente. As conexões são criptografadas, o acesso é por perfil e seguimos a LGPD.'],
  ['Quanto tempo leva a implantação?', 'Depende do número de unidades e de equipamentos. Depois do diagnóstico entregamos um cronograma com cada etapa: configuração, integração, importação dos cadastros e treinamento.'],
];

/* ------------------------------------------------------------------ header */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 16);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  const links: [string, string][] = [['#plataforma', 'Plataforma'], ['#app', 'App do morador'], ['#gessie', 'Gessie IA'], ['#seguranca', 'Segurança'], ['#faq', 'Dúvidas']];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'bg-[#060d18]/80 backdrop-blur-xl border-b border-white/[0.08]' : 'border-b border-transparent'}`}>
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#topo" className="flex items-center gap-2.5" aria-label="Softdotpro, início">
          <LogoMark className="w-8 h-8" />
          <span className="text-white text-[19px] font-bold tracking-tight">softdotpro</span>
        </a>
        <nav className="hidden lg:flex items-center gap-1 text-[14px] text-slate-300">
          {links.map(([h, t]) => <a key={h} href={h} className="rounded-full px-4 py-2 hover:text-white hover:bg-white/[0.06] transition">{t}</a>)}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <div className="relative group">
            <button className="rounded-full px-4 py-2 text-[14px] text-slate-300 hover:text-white">Entrar</button>
            <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition">
              <div className="w-64 rounded-2xl bg-[#0d1a2b] ring-1 ring-white/10 shadow-2xl p-2">
                <a href={PORTARIA_URL} className="flex gap-3 rounded-xl px-3 py-3 hover:bg-white/[0.06]"><IconBuilding className="w-5 h-5 text-sdblue mt-0.5" /><span><span className="block text-sm font-semibold text-white">Soft Portaria</span><span className="text-xs text-slate-400">Portaria, admin e síndico</span></span></a>
                <a href={SOFTOS_URL} className="flex gap-3 rounded-xl px-3 py-3 hover:bg-white/[0.06]"><IconBriefcase className="w-5 h-5 text-sdgreen mt-0.5" /><span><span className="block text-sm font-semibold text-white">SoftOS</span><span className="text-xs text-slate-400">Gestão da empresa e ponto</span></span></a>
              </div>
            </div>
          </div>
          <a href={whatsLink(MSG_DEMO)} target="_blank" rel="noopener" className="rounded-full bg-white px-5 py-2 text-[14px] font-semibold text-ink hover:bg-slate-200 transition">Agendar demonstração</a>
        </div>
        <button className="lg:hidden text-white p-2 -mr-2" onClick={() => setOpen(!open)} aria-label="Abrir menu" aria-expanded={open}>
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2}>{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
        </button>
      </div>
      {open && (
        <div className="lg:hidden px-6 pb-6">
          {links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3.5 text-lg text-slate-200 border-b border-white/[0.06]">{t}</a>)}
          <a href={PORTARIA_URL} className="block py-3.5 text-lg text-slate-200 border-b border-white/[0.06]">Entrar no Soft Portaria</a>
          <a href={SOFTOS_URL} className="block py-3.5 text-lg text-slate-200 border-b border-white/[0.06]">Entrar no SoftOS</a>
          <a href={whatsLink(MSG_DEMO)} target="_blank" rel="noopener" className="mt-5 block text-center rounded-full bg-white px-5 py-3.5 font-semibold text-ink">Agendar demonstração</a>
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ hero */

function PainelGuarita() {
  const cams = [
    { n: 'Entrada social', c: 'from-[#1d3b52] via-[#25485e] to-[#0f2535]' },
    { n: 'Garagem', c: 'from-[#2a3446] via-[#1f2a3a] to-[#121a26]' },
    { n: 'Hall Bloco A', c: 'from-[#33402f] via-[#263226] to-[#141c15]' },
    { n: 'Perímetro', c: 'from-[#28324a] via-[#1b2438] to-[#0e1424]' },
  ];
  const menu: [Ic, string, boolean][] = [[IconDoor, 'Acessos', true], [IconCalendar, 'Visitas', false], [IconPackage, 'Encomendas', false], [IconCamera, 'Câmeras', false], [IconShield, 'Ocorrências', false], [IconVote, 'Assembleias', false]];
  return (
    <BrowserFrame url="portaria.softdotpro.com/guarita">
      <div className="grid sm:grid-cols-[170px_1fr] md:grid-cols-[190px_1fr] min-h-[420px] text-left">
        <aside className="border-r border-white/[0.06] p-3 hidden sm:block">
          <div className="flex items-center gap-2 px-2 py-2"><LogoMark className="w-6 h-6" /><span className="text-[13px] font-semibold text-white">Guarita</span></div>
          <div className="mt-3 space-y-0.5 text-[12.5px]">
            {menu.map(([I, t, a]) => <div key={t} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${a ? 'bg-white/[0.07] text-white' : 'text-slate-400'}`}><I className="w-4 h-4" />{t}</div>)}
          </div>
        </aside>
        <div className="p-4 md:p-5">
          <div className="flex items-center justify-between">
            <div><p className="text-[15px] font-semibold text-white">Acessos em tempo real</p><p className="text-[11.5px] text-slate-400">Condomínio Residencial · hoje</p></div>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300"><span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" /><span className="relative w-2 h-2 rounded-full bg-emerald-400" /></span>Ao vivo</span>
          </div>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
            {cams.map((c) => (
              <div key={c.n} className={`relative aspect-video rounded-lg bg-gradient-to-br ${c.c} overflow-hidden ring-1 ring-white/[0.06]`}>
                <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,.025)_0_1px,transparent_1px_3px)]" />
                <span className="absolute left-1.5 top-1.5 flex items-center gap-1 text-[8.5px] font-semibold text-white/90"><span className="w-1.5 h-1.5 rounded-full bg-red-500" />{c.n}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-1.5">
            {PRODUTOS[0].linhas.map((l, i) => (
              <motion.div key={l.t} initial={ESTATICO ? false : { opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.15 }}
                className="flex items-center gap-3 rounded-xl bg-white/[0.03] ring-1 ring-white/[0.05] px-3 py-2.5">
                <span className="w-8 h-8 rounded-lg bg-white/[0.06] grid place-items-center text-sdblue shrink-0"><l.i className="w-4 h-4" /></span>
                <div className="min-w-0 flex-1"><p className="text-[12.5px] font-medium text-white truncate">{l.t}</p><p className="text-[11px] text-slate-400 truncate">{l.s}</p></div>
                <span className="hidden md:block text-[11px] text-slate-500">14:3{2 - i}</span>
                <Tag tone={l.tone}>{l.tag}</Tag>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function PhoneChamada({ className = '' }: { className?: string }) {
  return (
    <div className={`w-[200px] rounded-[2.2rem] p-[7px] bg-gradient-to-b from-slate-500 to-slate-800 shadow-[0_40px_80px_-20px_rgba(0,0,0,.8)] ${className}`}>
      <div className="relative rounded-[1.8rem] overflow-hidden aspect-[9/19.5] bg-gradient-to-b from-[#0f2f44] via-[#0a1c2c] to-[#050d17] text-white flex flex-col items-center px-4 pt-10 pb-6">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full" />
        <p className="text-[9px] tracking-[0.2em] uppercase text-sdgreen">Soft Portaria</p>
        <div className="mt-4 w-14 h-14 rounded-full bg-white/10 grid place-items-center animate-pulse-slow"><IconBuilding className="w-7 h-7 text-sdblue" /></div>
        <p className="mt-3 text-[15px] font-bold">Portaria</p>
        <p className="text-[10px] text-slate-400">Visitante na entrada social</p>
        <div className="mt-4 w-full rounded-xl bg-white/[0.06] ring-1 ring-white/10 p-2">
          <div className="aspect-video rounded-lg bg-gradient-to-br from-[#1d3b52] to-[#0f2535] relative"><span className="absolute left-1.5 top-1.5 text-[7px] flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-red-500" />AO VIVO</span></div>
        </div>
        <div className="mt-auto w-full flex justify-around">
          <span className="w-11 h-11 rounded-full bg-red-500 grid place-items-center"><IconPhone className="w-5 h-5 rotate-[135deg]" /></span>
          <span className="w-11 h-11 rounded-full bg-white/15 grid place-items-center"><IconDoor className="w-5 h-5" /></span>
          <span className="w-11 h-11 rounded-full bg-emerald-500 grid place-items-center"><IconPhone className="w-5 h-5" /></span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-[#060d18] text-white">
      <div className="absolute inset-0 bg-grid opacity-[0.06]" />
      <div className="absolute left-1/2 -translate-x-1/2 -top-[300px] w-[1100px] h-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(3,198,240,.28),transparent)]" />
      <div className="absolute right-[-200px] top-[200px] w-[600px] h-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(140,232,139,.12),transparent)]" />

      <div className="relative container mx-auto px-6 pt-32 md:pt-44 text-center">
        <motion.div initial={ESTATICO ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <a href="#gessie" className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] ring-1 ring-white/10 pl-1.5 pr-4 py-1.5 text-[13px] text-slate-300 hover:bg-white/[0.1] transition">
            <span className="rounded-full bg-gradient-to-r from-sdblue to-sdgreen px-2.5 py-0.5 text-[11px] font-bold text-ink">NOVO</span>
            <span className="hidden sm:inline">Gessie: a portaria virtual com inteligência artificial</span><span className="sm:hidden">Gessie: portaria virtual com IA</span>
            <IconArrow className="w-3.5 h-3.5" />
          </a>
          <h1 className="mt-8 mx-auto max-w-5xl text-[2.6rem] sm:text-6xl lg:text-[5.2rem] font-extrabold leading-[1.03] tracking-[-0.045em]">
            A plataforma que conecta <span className="text-gradient">portaria, pessoas e gestão</span>
          </h1>
          <p className="mt-7 mx-auto max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed">
            Controle de acesso, interfone no celular, atendimento por IA, telefonia, monitoramento e ERP.
            Tudo integrado aos equipamentos que você já tem, operando 24 horas na nuvem.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <BtnPrimary href={whatsLink(MSG_DEMO)}>Agendar demonstração</BtnPrimary>
            <a href="#plataforma" className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/20 hover:bg-white/[0.06] transition">Conhecer a plataforma</a>
          </div>
        </motion.div>

        <motion.div initial={ESTATICO ? false : { opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mt-16 md:mt-20 mx-auto max-w-5xl">
          <div className="absolute -inset-x-10 -top-10 bottom-0 bg-gradient-to-b from-sdblue/20 to-transparent blur-3xl rounded-full" />
          <div className="relative [perspective:2000px]">
            <div className="md:[transform:rotateX(6deg)] origin-bottom"><PainelGuarita /></div>
          </div>
          <PhoneChamada className="hidden md:block absolute -right-6 lg:-right-16 -bottom-10" />
          <div className="hidden md:flex absolute -left-8 lg:-left-16 top-28 items-center gap-3 rounded-2xl bg-[#0d1a2b]/80 backdrop-blur-xl ring-1 ring-white/15 px-4 py-3 text-left shadow-2xl">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-sdblue to-sdgreen grid place-items-center text-ink"><IconBot className="w-5 h-5" /></span>
            <span><span className="block text-[13px] font-semibold">Gessie atendeu o interfone</span><span className="block text-[11px] text-slate-400">Morador autorizou pelo app</span></span>
          </div>
        </motion.div>
      </div>

      <div className="relative mt-24 border-t border-white/[0.06] py-10">
        <p className="text-center text-[13px] text-slate-500 mb-6">Integrado aos equipamentos e serviços que o mercado já usa</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="marquee-track flex gap-16 w-max">
            {[...INTEGRACOES, ...INTEGRACOES].map((n, i) => <span key={i} className="text-xl font-bold tracking-tight text-slate-500 whitespace-nowrap">{n}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ números */

function Numeros() {
  const n: [string, string, string][] = [
    ['24/7', 'Operação contínua', 'Monitoramento dos sistemas e atendimento por IA a qualquer hora.'],
    ['2', 'Servidores em tempo real', 'Principal em nuvem e reserva sincronizado, prontos para assumir.'],
    ['6', 'Sistemas integrados', 'Portaria, IA, ERP, telefonia, câmeras e automação conversando entre si.'],
    ['100%', 'Tecnologia própria', 'Desenvolvemos e operamos tudo. As melhorias saem rápido.'],
  ];
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4">
        {n.map(([v, t, d], i) => (
          <Reveal key={t} delay={i * 0.06} className={`py-12 md:py-14 px-4 md:px-8 ${i % 2 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} border-slate-200`}>
            <p className="text-5xl md:text-6xl font-extrabold tracking-[-0.04em] text-gradient-dark">{v}</p>
            <p className="mt-3 font-semibold text-ink">{t}</p>
            <p className="mt-1.5 text-[15px] text-slate-500 leading-relaxed hidden md:block">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ plataforma (abas) */

function Plataforma() {
  const [ativo, setAtivo] = useState(0);
  const p = PRODUTOS[ativo];
  return (
    <section id="plataforma" className="py-28 md:py-36 bg-white">
      <div className="container mx-auto px-6">
        <Heading eyebrow="Plataforma" title={<>Seis sistemas.<br className="hidden md:block" /> Uma operação só.</>}
          text="Cada produto resolve uma parte do trabalho e todos conversam entre si: a portaria chama o morador, a IA atende o interfone, a central acompanha as câmeras e a gestão enxerga tudo." />

        <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap md:justify-center scrollbar-none" role="tablist">
          {PRODUTOS.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === ativo} onClick={() => setAtivo(i)}
              className={`shrink-0 flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition ${i === ativo ? 'bg-ink text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              <x.icon className="w-4 h-4" />{x.nome}
            </button>
          ))}
        </div>

        <div className="mt-10 rounded-[2rem] bg-[#060d18] overflow-hidden relative">
          <div className="absolute inset-0 bg-grid opacity-[0.05]" />
          <div className="absolute -right-40 -top-40 w-[520px] h-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(3,198,240,.22),transparent)]" />
          <AnimatePresence mode="wait">
            <motion.div key={p.id} initial={ESTATICO ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}
              className="relative grid lg:grid-cols-[1fr_1.15fr] gap-12 p-7 md:p-14 items-center">
              <div className="text-white">
                <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-sdgreen">{p.tag}</span>
                <h3 className="mt-4 text-3xl md:text-[2.6rem] font-extrabold tracking-[-0.03em] leading-[1.1]">{p.titulo}</h3>
                <p className="mt-5 text-lg text-slate-400 leading-relaxed">{p.desc}</p>
                <ul className="mt-8 grid sm:grid-cols-2 gap-3">
                  {p.itens.map((t) => <li key={t} className="flex gap-2.5 text-[15px] text-slate-200"><IconCheck className="w-5 h-5 text-sdgreen shrink-0 mt-0.5" />{t}</li>)}
                </ul>
                <div className="mt-10 flex flex-wrap gap-3">
                  <BtnPrimary href={whatsLink(`Olá! Quero conhecer o ${p.nome}.`)}>Falar sobre o {p.nome}</BtnPrimary>
                  {p.link && <a href={p.link} className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/20 hover:bg-white/[0.06] transition">{p.link.startsWith('#') ? 'Saiba mais' : 'Entrar no sistema'}</a>}
                </div>
              </div>
              <BrowserFrame url={p.url}>
                <div className="p-4 md:p-5">
                  <div className="grid grid-cols-3 gap-2.5">
                    {p.kpis.map(([v, l]) => (
                      <div key={l} className="rounded-xl bg-white/[0.04] ring-1 ring-white/[0.06] p-3.5">
                        <p className="text-xl md:text-2xl font-bold text-white tracking-tight">{v}</p><p className="text-[11px] text-slate-400 mt-0.5">{l}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-2">
                    {p.linhas.map((l) => (
                      <div key={l.t} className="flex items-center gap-3 rounded-xl bg-white/[0.03] ring-1 ring-white/[0.05] px-3.5 py-3">
                        <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-sdblue/20 to-sdgreen/10 grid place-items-center text-sdblue shrink-0"><l.i className="w-[18px] h-[18px]" /></span>
                        <div className="min-w-0 flex-1"><p className="text-[13px] font-medium text-white truncate">{l.t}</p><p className="text-[11.5px] text-slate-400 truncate">{l.s}</p></div>
                        <Tag tone={l.tone}>{l.tag}</Tag>
                      </div>
                    ))}
                  </div>
                </div>
              </BrowserFrame>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-4 text-center text-xs text-slate-400">Telas ilustrativas.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ app (bento) */

function Tile({ icon: I, t, d }: { icon: Ic; t: string; d: string }) {
  return (
    <div className="h-full rounded-[1.75rem] bg-white ring-1 ring-slate-200 p-7 hover:shadow-xl hover:shadow-slate-200/70 transition">
      <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sdblue/15 to-sdgreen/20 text-sdblue-700 grid place-items-center"><I className="w-5 h-5" /></span>
      <h3 className="mt-5 text-lg font-bold text-ink">{t}</h3>
      <p className="mt-1.5 text-[15px] text-slate-600 leading-relaxed">{d}</p>
    </div>
  );
}

function AppMorador() {
  return (
    <section id="app" className="py-28 md:py-36 bg-[#f5f7fa]">
      <div className="container mx-auto px-6">
        <Heading eyebrow="App do morador" title={<>O condomínio inteiro<br className="hidden md:block" /> na palma da mão.</>}
          text="Gratuito para os moradores, no Android e no iPhone. Toca como uma ligação quando a portaria chama e reúne no celular o que antes dependia de interfone, papel e grupo de WhatsApp." />
        <div className="grid md:grid-cols-6 gap-5">
          <Reveal className="md:col-span-4 md:row-span-2">
            <div className="relative h-full min-h-[520px] md:min-h-[460px] rounded-[1.75rem] bg-[#060d18] overflow-hidden p-9 md:p-12 text-white">
              <div className="absolute inset-0 bg-grid opacity-[0.06]" />
              <div className="absolute -left-20 -bottom-32 w-[480px] h-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(3,198,240,.3),transparent)]" />
              <div className="relative max-w-sm">
                <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-sdgreen">Interfone no celular</span>
                <h3 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] leading-tight">Atenda a portaria de onde estiver.</h3>
                <p className="mt-4 text-slate-400 leading-relaxed">Chamada com toque de ligação mesmo com o app fechado, vídeo da câmera da entrada e abertura do portão na mesma tela.</p>
                <div className="mt-8"><StoreBadges /></div>
              </div>
              <PhoneChamada className="hidden sm:block absolute right-8 md:right-12 -bottom-28" />
            </div>
          </Reveal>
          <Reveal className="md:col-span-2" delay={0.05}><Tile icon={IconFace} t="Facial do visitante" d="Envie um convite e o visitante cadastra a própria face antes de chegar." /></Reveal>
          <Reveal className="md:col-span-2" delay={0.1}><Tile icon={IconCamera} t="Câmeras e portões" d="Veja as câmeras liberadas e abra os acessos com confirmação." /></Reveal>
          <Reveal className="md:col-span-2" delay={0.05}><Tile icon={IconPackage} t="Encomendas" d="Aviso na hora em que a encomenda chega à portaria." /></Reveal>
          <Reveal className="md:col-span-2" delay={0.1}><Tile icon={IconCalendar} t="Reservas e ocorrências" d="Agende espaços comuns e registre ocorrências com fotos." /></Reveal>
          <Reveal className="md:col-span-2" delay={0.15}><Tile icon={IconVote} t="Assembleias digitais" d="Participe e vote pelo celular, com apuração e relatórios." /></Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ gessie */

function Gessie() {
  const msgs = [
    { who: 'Visitante', txt: 'Boa tarde, vim entregar uma encomenda no 1203.', ia: false },
    { who: 'Gessie', txt: 'Boa tarde! Vou avisar o morador do 1203 agora. Só um instante.', ia: true },
    { who: 'Gessie → app do morador', txt: 'Tem uma entrega para você na portaria. Posso liberar?', ia: true },
    { who: 'Morador', txt: 'Pode liberar!', ia: false },
    { who: 'Gessie', txt: 'Liberado. O portão vai abrir, pode entrar.', ia: true },
  ];
  const cards: [Ic, string, string][] = [
    [IconClock, '24 horas por dia', 'Atende de madrugada, em feriados e nos horários de pico, sem fila.'],
    [IconWave, 'Voz natural', 'Conversa em português, entende o pedido e responde na hora.'],
    [IconPhone, 'Fala com o morador', 'Chama pelo app com toque de ligação ou pelo WhatsApp.'],
    [IconHeadset, 'Humano quando precisa', 'Transfere para o porteiro ou para a central de monitoramento.'],
  ];
  return (
    <section id="gessie" className="relative py-28 md:py-36 bg-[#060d18] text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.05]" />
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[900px] h-[500px] rounded-full bg-[radial-gradient(closest-side,rgba(140,232,139,.14),transparent)]" />
      <div className="relative container mx-auto px-6">
        <Heading light eyebrow="Gessie · inteligência artificial" title={<>Uma atendente que nunca dorme e não deixa ninguém esperando.</>}
          text="A Gessie atende o interfone por voz, entende o que o visitante precisa, consulta o cadastro e chama o morador pelo app ou pelo WhatsApp. Quando o caso pede uma pessoa, transfere para a central." />
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6 items-stretch">
          <Reveal>
            <div className="h-full rounded-[1.75rem] bg-white/[0.03] ring-1 ring-white/10 p-6 md:p-8">
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.07]">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-gradient-to-br from-sdblue to-sdgreen grid place-items-center text-ink"><IconBot className="w-5 h-5" /></span>
                  <div><p className="font-semibold">Gessie</p><p className="text-xs text-slate-400">Interfone · entrada social</p></div>
                </div>
                <div className="flex items-center gap-[3px] h-6" aria-hidden="true">
                  {[8, 16, 10, 22, 14, 18, 9, 20, 12].map((h, i) => <span key={i} className="w-[3px] rounded-full bg-sdgreen/80 wave" style={{ height: h, animationDelay: `${i * 0.1}s` }} />)}
                </div>
              </div>
              <div className="pt-6 space-y-4">
                {msgs.map((m, i) => (
                  <motion.div key={i} initial={ESTATICO ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 * i }}
                    className={`max-w-[85%] ${m.ia ? 'ml-auto text-right' : ''}`}>
                    <p className="text-[11px] text-slate-500 mb-1">{m.who}</p>
                    <p className={`inline-block rounded-2xl px-4 py-2.5 text-[15px] text-left ${m.ia ? 'bg-gradient-to-r from-sdblue to-sdgreen text-ink font-medium' : 'bg-white/[0.08] text-slate-100'}`}>{m.txt}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-6">
            {cards.map(([I, t, d], i) => (
              <Reveal key={t} delay={i * 0.07}>
                <div className="h-full rounded-[1.75rem] bg-white/[0.03] ring-1 ring-white/10 p-7">
                  <I className="w-7 h-7 text-sdgreen" />
                  <h3 className="mt-5 text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-[15px] text-slate-400 leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-12 text-center"><BtnPrimary href={whatsLink('Olá! Quero ver a Gessie funcionando.')}>Ver a Gessie funcionando</BtnPrimary></Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ segurança */

function Seguranca() {
  const itens: [Ic, string, string][] = [
    [IconCloud, 'Nuvem com redundância', 'Servidor principal em nuvem e servidor de reserva sincronizado em tempo real, pronto para assumir.'],
    [IconShield, 'Backup diário externo', 'Cópias diárias guardadas fora do ambiente de produção, com restauração testada.'],
    [IconLock, 'Conexões criptografadas', 'Tráfego cifrado entre apps, sistemas, placas e equipamentos instalados.'],
    [IconFace, 'LGPD e privacidade', 'Acesso por perfil, registro de auditoria e política de privacidade publicada.'],
    [IconChart, 'Monitoramento 24 horas', 'Vigilância automática dos servidores e serviços, com alerta imediato para a equipe.'],
    [IconPlug, 'Proteção contra ataques', 'Tráfego protegido por rede de borda e servidores fechados a acessos externos.'],
  ];
  return (
    <section id="seguranca" className="py-28 md:py-36 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-16">
        <div className="lg:sticky lg:top-28 self-start">
          <Heading center={false} eyebrow="Segurança e confiabilidade" title="Infraestrutura de quem não pode parar."
            text="Portaria e controle de acesso funcionam 24 horas por dia. Por isso cuidamos de cada camada, dos servidores aos equipamentos instalados no condomínio." />
        </div>
        <div className="grid sm:grid-cols-2 gap-px bg-slate-200 rounded-[1.75rem] overflow-hidden ring-1 ring-slate-200 self-start">
          {itens.map(([I, t, d], i) => (
            <Reveal key={t} delay={(i % 2) * 0.06} className="bg-white p-9 hover:bg-slate-50 transition">
              <I className="w-8 h-8 text-sdblue-700" />
              <h3 className="mt-5 text-lg font-bold text-ink">{t}</h3>
              <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ como funciona + público */

function ComoFunciona() {
  const passos: [string, string][] = [
    ['Diagnóstico', 'Visitamos a operação e levantamos equipamentos, fluxos e o que precisa mudar.'],
    ['Implantação', 'Configuramos, integramos os equipamentos e importamos os cadastros.'],
    ['Treinamento', 'Capacitamos porteiros, gestores e síndicos, e orientamos os moradores.'],
    ['Evolução contínua', 'Suporte, monitoramento e melhorias constantes junto com você.'],
  ];
  const publicos: [Ic, string, string][] = [
    [IconBuilding, 'Condomínios e síndicos', 'Portaria presencial, remota ou híbrida, com o morador no centro.'],
    [IconChart, 'Administradoras', 'Vários condomínios num só painel, com administradores por condomínio.'],
    [IconShield, 'Portaria e segurança', 'Central remota, monitoramento e gestão das equipes em campo.'],
    [IconBriefcase, 'Empresas de serviços', 'Ordens de serviço, ponto e financeiro integrados no SoftOS.'],
  ];
  return (
    <section className="py-28 md:py-36 bg-[#f5f7fa]">
      <div className="container mx-auto px-6">
        <Heading eyebrow="Como trabalhamos" title="Do diagnóstico ao suporte do dia a dia." />
        <div className="relative grid md:grid-cols-4 gap-10 md:gap-8">
          <div className="hidden md:block absolute top-6 left-[12%] right-[12%] h-px bg-gradient-to-r from-sdblue via-sdgreen to-sdblue opacity-60" />
          {passos.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="relative text-center">
              <span className="relative mx-auto w-12 h-12 rounded-full bg-ink text-white grid place-items-center font-bold ring-8 ring-[#f5f7fa]">{i + 1}</span>
              <h3 className="mt-6 text-xl font-bold text-ink">{t}</h3>
              <p className="mt-2 text-[15px] text-slate-600 leading-relaxed max-w-[260px] mx-auto">{d}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-32"><Heading eyebrow="Para quem" title="Feito para quem cuida de pessoas e patrimônio." /></div>
        <div className="-mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {publicos.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 0.06}>
              <div className="h-full rounded-[1.75rem] bg-white ring-1 ring-slate-200 p-7 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 transition duration-300">
                <I className="w-7 h-7 text-sdblue-700" />
                <h3 className="mt-5 text-lg font-bold text-ink">{t}</h3>
                <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ faq */

function Faq() {
  const [aberto, setAberto] = useState<number | null>(0);
  return (
    <section id="faq" className="py-28 md:py-36 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-[1fr_1.6fr] gap-6 lg:gap-16">
        <Heading center={false} eyebrow="Perguntas frequentes" title="Dúvidas comuns." text="Não achou a sua? Fale com a gente pelo WhatsApp, respondemos rápido." />
        <div className="divide-y divide-slate-200 border-y border-slate-200 self-start">
          {FAQ.map(([q, a], i) => (
            <div key={q}>
              <button onClick={() => setAberto(aberto === i ? null : i)} aria-expanded={aberto === i}
                className="w-full flex items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-ink hover:text-sdblue-700 transition">
                {q}
                <IconPlus className={`w-5 h-5 shrink-0 transition-transform duration-300 ${aberto === i ? 'rotate-45' : ''}`} />
              </button>
              <div className={`grid transition-all duration-300 ${aberto === i ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'}`}>
                <p className="overflow-hidden text-[16px] text-slate-600 leading-relaxed pr-10">{a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ contato */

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
  const campo = 'w-full rounded-xl bg-white/[0.04] ring-1 ring-white/10 px-4 py-3.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sdblue transition';
  const contatos: [Ic, string, string, string][] = [
    [IconWhats, 'WhatsApp e telefone', WHATS_TXT, whatsLink('Olá! Vim pelo site da Softdotpro.')],
    [IconBriefcase, 'Comercial', 'contato@softdotpro.com', 'mailto:contato@softdotpro.com'],
    [IconHeadset, 'Suporte aos usuários dos apps', 'suporte@softdotpro.com', 'mailto:suporte@softdotpro.com'],
  ];
  return (
    <section id="contato" className="relative py-28 md:py-36 bg-[#060d18] text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.05]" />
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-60 w-[1000px] h-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(3,198,240,.22),transparent)]" />
      <div className="relative container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
        <Reveal>
          <Eyebrow light>Fale com a Softdotpro</Eyebrow>
          <h2 className="mt-5 text-4xl md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.03]">Vamos levar sua operação para o <span className="text-gradient">próximo nível</span>.</h2>
          <p className="mt-6 text-lg text-slate-400 leading-relaxed max-w-lg">Agende uma demonstração sem compromisso. Mostramos os sistemas funcionando e montamos uma proposta para a sua realidade.</p>
          <div className="mt-10 space-y-3 max-w-md">
            {contatos.map(([I, l, v, h]) => (
              <a key={l} href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                className="flex items-center gap-4 rounded-2xl bg-white/[0.03] ring-1 ring-white/10 p-4 hover:bg-white/[0.07] transition">
                <span className="w-11 h-11 rounded-xl bg-white/[0.06] grid place-items-center text-sdgreen"><I className="w-5 h-5" /></span>
                <span><span className="block text-xs text-slate-400">{l}</span><span className="block font-semibold">{v}</span></span>
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">Comercial de segunda a sexta, das 9h às 18h. Sistemas monitorados 24 horas.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={enviar} className="rounded-[1.75rem] bg-white/[0.04] backdrop-blur-xl ring-1 ring-white/10 p-7 md:p-10 shadow-2xl">
            <h3 className="text-2xl font-bold tracking-tight">Solicite uma proposta</h3>
            <p className="mt-1.5 text-sm text-slate-400">Ao enviar, a conversa abre no WhatsApp com os dados preenchidos.</p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <label><span className="sr-only">Nome</span><input name="nome" value={f.nome} onChange={set} required placeholder="Seu nome" className={campo} /></label>
              <label><span className="sr-only">Telefone</span><input name="telefone" value={f.telefone} onChange={set} placeholder="Telefone ou WhatsApp" className={campo} /></label>
              <label className="sm:col-span-2"><span className="sr-only">Condomínio ou empresa</span><input name="empresa" value={f.empresa} onChange={set} placeholder="Condomínio ou empresa" className={campo} /></label>
              <label className="sm:col-span-2"><span className="sr-only">Interesse</span>
                <select name="interesse" value={f.interesse} onChange={set} required className={`${campo} [&>option]:text-ink`}>
                  <option value="">Qual solução interessa?</option>
                  {PRODUTOS.map((p) => <option key={p.nome}>{p.nome}</option>)}
                  <option>Projeto completo / ainda não sei</option>
                </select>
              </label>
              <label className="sm:col-span-2"><span className="sr-only">Mensagem</span><textarea name="mensagem" value={f.mensagem} onChange={set} rows={4} placeholder="Conte sobre a sua necessidade: número de unidades, equipamentos, tipo de portaria..." className={campo} /></label>
            </div>
            <button type="submit" className="mt-6 w-full inline-flex justify-center items-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-ink hover:bg-slate-200 transition">
              <IconWhats className="w-5 h-5" /> Enviar pelo WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ rodapé */

function Footer() {
  return (
    <footer className="bg-[#040912] text-slate-400 border-t border-white/[0.06]">
      <div className="container mx-auto px-6 pt-16 pb-10 grid md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12">
        <div>
          <div className="flex items-center gap-2.5"><LogoMark className="w-8 h-8" /><span className="text-white text-[19px] font-bold tracking-tight">softdotpro</span></div>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed">Software, inteligência artificial e integração de equipamentos para condomínios, administradoras e empresas de serviços.</p>
          <div className="mt-7"><StoreBadges /></div>
        </div>
        <div>
          <p className="text-white text-sm font-semibold mb-5">Plataforma</p>
          <ul className="space-y-3 text-[15px]">{PRODUTOS.map((p) => <li key={p.nome}><a href="#plataforma" className="hover:text-white transition">{p.nome}</a></li>)}</ul>
        </div>
        <div>
          <p className="text-white text-sm font-semibold mb-5">Acesso</p>
          <ul className="space-y-3 text-[15px]">
            <li><a href={PORTARIA_URL} className="hover:text-white transition">Entrar no Soft Portaria</a></li>
            <li><a href={SOFTOS_URL} className="hover:text-white transition">Entrar no SoftOS</a></li>
            <li><a href={APPSTORE_URL} target="_blank" rel="noopener" className="hover:text-white transition">App para iPhone</a></li>
            <li><a href={PLAY_URL} target="_blank" rel="noopener" className="hover:text-white transition">App para Android</a></li>
          </ul>
        </div>
        <div>
          <p className="text-white text-sm font-semibold mb-5">Institucional</p>
          <ul className="space-y-3 text-[15px]">
            <li><a href="https://portaria.softdotpro.com/portaria/privacidade/" className="hover:text-white transition">Política de privacidade</a></li>
            <li><a href="https://portaria.softdotpro.com/portaria/termos/" className="hover:text-white transition">Termos de uso</a></li>
            <li><a href="https://portaria.softdotpro.com/portaria/excluir-conta/" className="hover:text-white transition">Excluir minha conta</a></li>
            <li><a href="#contato" className="hover:text-white transition">Contato</a></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 py-6 border-t border-white/[0.06] flex flex-col md:flex-row gap-2 justify-between text-[13px] text-slate-500">
        <p>&copy; {new Date().getFullYear()} Softdotpro. Todos os direitos reservados.</p>
        <p>57.193.694 SHELLINGTON RAFAEL TOMAZ DE CASTRO · CNPJ 57.193.694/0001-48 · Maceió/AL</p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ página */

export default function App() {
  return (
    <MotionConfig reducedMotion={ESTATICO ? 'always' : 'user'}>
      <div className="min-h-screen font-sans text-ink bg-white antialiased">
        <Header />
        <main>
          <Hero />
          <Numeros />
          <Plataforma />
          <AppMorador />
          <Gessie />
          <Seguranca />
          <ComoFunciona />
          <Faq />
          <Contato />
        </main>
        <Footer />
        <a href={whatsLink('Olá! Vim pelo site da Softdotpro.')} target="_blank" rel="noopener" aria-label="Falar no WhatsApp"
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-xl shadow-black/30 hover:scale-105 transition">
          <IconWhats className="w-7 h-7" />
        </a>
      </div>
    </MotionConfig>
  );
}
