"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock3,
  FileCheck2,
  Gauge,
  GraduationCap,
  HardHat,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  Mountain,
  MoveUpRight,
  Phone,
  Pickaxe,
  Road,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  TreePine,
  Upload,
  Users,
  Waves,
  Wrench,
  X,
  Zap,
} from "lucide-react";

const navigation = [
  ["Empresa", "#empresa"],
  ["Serviços", "#servicos"],
  ["Obras", "#obras"],
  ["Clientes", "#clientes"],
  ["Compromisso", "#compromisso"],
  ["Carreiras", "#carreiras"],
  ["Notícias", "#noticias"],
  ["Contato", "#contato"],
] as const;

const linkedinUrl = "https://www.linkedin.com/company/aelengenharia/posts/?feedView=all";

type NumberItem = {
  readonly value: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly label: string;
};

const numbers: readonly NumberItem[] = [
  { value: 20, prefix: undefined, suffix: " anos", label: "de solidez construtiva" },
  { value: 500, prefix: "+", suffix: undefined, label: "obras realizadas" },
  { value: 30, prefix: "+", suffix: undefined, label: "clientes atendidos" },
  { value: 1000, prefix: "+", suffix: undefined, label: "colaboradores" },
  { value: 200, prefix: "+", suffix: undefined, label: "equipamentos próprios" },
  { value: 5, prefix: undefined, suffix: undefined, label: "cidades com presença regional" },
];

const services = [
  {
    icon: TreePine,
    index: "01",
    title: "Supressão Vegetal",
    text: "Realizamos serviços de supressão vegetal com planejamento técnico, equipamentos especializados e equipes capacitadas, atendendo rigorosamente às exigências ambientais e de segurança.",
    tag: "Responsabilidade ambiental",
    image: "/img-supressao.jpg",
    bullets: [
      "Limpeza de áreas",
      "Destocamento e enleiramento",
      "Gestão de resíduos vegetais",
      "Resgate de Fauna e Flora",
      "Atendimento às condicionantes ambientais",
    ],
  },
  {
    icon: Road,
    index: "02",
    title: "Pavimentação",
    text: "Executamos obras de pavimentação com alto padrão de qualidade, garantindo durabilidade, segurança e desempenho para vias urbanas, industriais e de mineração.",
    tag: "Infraestrutura viária",
    image: "/img-pavimentacao.jpg",
    bullets: [
      "Pavimentação asfáltica",
      "Recuperação de vias",
      "Infraestrutura viária",
    ],
  },
  {
    icon: Building2,
    index: "03",
    title: "Construção Civil",
    text: "Desenvolvemos obras civis para os setores industrial, comercial e de infraestrutura, oferecendo soluções completas do planejamento à execução.",
    tag: "Obras industriais & infraestrutura",
    image: "/img-obras-civis.jpg",
    bullets: [
      "Edificações industriais",
      "Obras de infraestrutura",
      "Drenagem",
      "Obras complementares",
    ],
  },
  {
    icon: Mountain,
    index: "04",
    title: "Terraplenagem",
    text: "Executamos serviços de movimentação de solo com equipamentos de alta performance, assegurando precisão, produtividade e qualidade em todas as etapas da obra.",
    tag: "Precisão e tecnologia",
    image: "/img-terraplanagem-urbana.png",
    bullets: [
      "Corte e aterro",
      "Compactação de solo",
      "Execução de subleito e reforço de subleito",
      "Execução de base e sub-base",
      "Regularização de terrenos",
      "Implantação de plataformas industriais",
    ],
  },
  {
    icon: Pickaxe,
    index: "05",
    title: "Mineração",
    text: "Atuamos em todas as etapas de um projeto de mineração, oferecendo soluções integradas que garantem eficiência operacional, segurança, produtividade e sustentabilidade.",
    tag: "Operação de lavra & movimentação",
    image: "/img-servicos-mineracao.jpg",
    bullets: [
      "Lavra de mina",
      "Carga e transporte de minério e estéril",
      "Manutenção e Abertura de vias de acesso",
      "Alimentação de plantas de beneficiamento",
      "Espalhamento e Conformação de Pilhas",
    ],
  },
  {
    icon: Waves,
    index: "06",
    title: "Diques e Barragens",
    text: "Especialistas na execução, reforço e alteamento de diques, aplicando rigoroso controle tecnológico e soluções de engenharia para garantir estabilidade e segurança das estruturas.",
    tag: "Engenharia de contenção & maciços",
    image: "/img-terraplanagem.jpg",
    bullets: [
      "Execução de bermas de equilíbrio",
      "Execução de filtros horizontais e verticais",
      "Reforço estrutural de maciços",
      "Movimentação de terras e conformação de aterros",
      "Implantação e reestruturação de sistemas de instrumentação e monitoramento",
      "Execução de sistemas de drenagem superficial e subterrânea",
      "Proteção superficial e camada vegetal dos maciços",
    ],
  },
] as const;

const locations = ["Parauapebas", "Marabá", "Canaã dos Carajás", "Ourilândia do Norte", "Curionópolis"] as const;

const companyValues = [
  { icon: Users, title: "Valorização das Pessoas", text: "Promovemos respeito, inclusão e desenvolvimento contínuo, porque nosso maior ativo são as pessoas." },
  { icon: ShieldCheck, title: "Segurança & Saúde", text: "Priorizamos a integridade e o bem-estar em todas as nossas operações." },
  { icon: FileCheck2, title: "Excelência e Qualidade", text: "Buscamos soluções com alto padrão técnico, eficiência e compromisso com resultados." },
  { icon: Leaf, title: "Responsabilidade Socioambiental", text: "Atuamos com consciência ambiental e responsabilidade social." },
  { icon: MapPinned, title: "Compromisso com o Desenvolvimento", text: "Geramos valor econômico, social e cultural nas regiões onde atuamos." },
] as const;

const socialPrograms = [
  {
    icon: Sparkles,
    title: "Certificado GPTW 2026 - 2027",
    tag: "Great Place to Work",
    text: "A A&L Engenharia celebra a conquista da certificação GPTW 2026 e 2027, reconhecimento que reforça o compromisso da empresa com a valorização das pessoas, o bem-estar dos colaboradores e a construção de um excelente ambiente de trabalho.",
    image: "/certificacao-gptw-2026-2027.png",
    fitContain: true,
  },
  {
    icon: FileCheck2,
    title: "Certificado ISO 9001-45001",
    tag: "Bureau Veritas Certification",
    text: "Bureau Veritas Certification Holding SAS - UK Branch certifica A&L Engenharia, a organização foi avaliada e se encontra em conformidade com os requisitos da norma ISO 9001:2015- Escopo de Certificação: execução de obras de pavimentação, terraplenagem, civil, viárias, supressão vegetal e serviços de escavação, carga e transporte de estéril e minério.",
    image: "/certificacao-iso-9001-45001.png",
    fitContain: true,
  },
  {
    icon: Users,
    title: "Programa Jovem Aprendiz",
    tag: "Inclusão & Parceria SENAI",
    text: "Recebemos na matriz da A&L Engenharia novos aprendizes do SENAI, proporcionando a primeira oportunidade profissional, aprendizado técnico e desenvolvimento de novas carreiras.",
    image: "/jovem-aprendiz-ael.jpg",
    fitContain: false,
  },
  {
    icon: ShieldCheck,
    title: "Segurança & Saúde Ocupacional",
    tag: "Gestão Integrada & ESG",
    text: "Conformidade com os mais altos padrões de Segurança do Trabalho, Saúde Ocupacional e Preservação Ambiental aplicados rigorosamente em todas as nossas frentes de serviço.",
    image: "/ael-operacao-mineracao.png",
    fitContain: false,
  },
] as const;

const timeline = [
  { year: "2006", title: "Fundação", text: "Fundação da A&L Engenharia em Parauapebas, orientada por trabalho e presença em campo." },
  { year: "2012", title: "50 Equipamentos", text: "Expansão expressiva da frota própria com 50 equipamentos operacionais." },
  { year: "2013", title: "1º Contrato Vale Supressão", text: "Início da parceria estratégica para execução de supressão vegetal." },
  { year: "2017", title: "Construção Sede A&L", text: "Implantação da sede própria administrativa e centro operacional em Parauapebas." },
  { year: "2019", title: "1º Contrato Prosap", text: "Ingresso nos grandes projetos de saneamento e infraestrutura urbana." },
  { year: "2021", title: "Usina de Asfalto A&L", text: "Construção de usina própria de asfalto para alta performance viária." },
  { year: "2023", title: "+ 300 Funcionários", text: "Crescimento sustentável superando a marca de 300 colaboradores." },
  { year: "2025", title: "ISO 9001:2015", text: "1º Selo de Qualidade e certificação internacional pelo Bureau Veritas." },
  { year: "2025", title: "1º Contrato Mineração Ligga", text: "Ampliação das operações no setor mineral com novo cliente estratégico." },
  { year: "2026", title: "07 Contratos Ativos", text: "20 anos de solidez construtiva com 07 grandes contratos ativos no Pará." },
] as const;

const partners = [
  { name: "Vale", tag: "Mineração & Metais", logo: "/logo-vale.png" },
  { name: "Prefeitura de Parauapebas", tag: "Governo & Infraestrutura", logo: "/logo-parauapebas.png" },
  { name: "Ligga Telecom", tag: "Tecnologia & Conectividade", logo: "/logo-ligga.png" },
  { name: "Prefeitura de Canaã dos Carajás", tag: "Governo & Infraestrutura", logo: "/logo-canaa.png" },
  { name: "Engeform", tag: "Engenharia & Obras", logo: "/logo-engeform.png" },
  { name: "Enfil", tag: "Engenharia Ambiental", logo: "/logo-enfil.png" },
  { name: "Layne", tag: "Mineração & Geotécnica", logo: "/logo-layne.png" },
  { name: "OZ Minerals", tag: "Mineração & Metais", logo: "/logo-oz-minerals.png" },
  { name: "Construmabe", tag: "Construção & Infraestrutura", logo: "/logo-construmabe.png" },
] as const;

const projects = [
  { title: "Serviços de Mineração — Carga e Transporte", category: "Mineração", place: "Cava de Mineração — Pará", status: "Caso de sucesso", image: "/img-servicos-mineracao.jpg" },
  { title: "Obras Civis & Concretagem de Fundações", category: "Construção Civil", place: "Plantas de Processo", status: "Portfólio", image: "/img-obras-civis.jpg" },
  { title: "Terraplenagem e Movimentação de Solo", category: "Terraplenagem", place: "Região Norte", status: "Portfólio", image: "/img-terraplanagem-urbana.png" },
  { title: "Alteamento e Execução de Diques e Barragens", category: "Diques e Barragens", place: "Sul do Pará", status: "Caso de sucesso", image: "/img-terraplanagem.jpg" },
  { title: "Pavimentação Asfáltica Viária e Operacional", category: "Pavimentação", place: "Sul do Pará", status: "Portfólio", image: "/img-pavimentacao.jpg" },
  { title: "Supressão Vegetal com Manejo Socioambiental", category: "Supressão Vegetal", place: "Áreas Autorizadas — Pará", status: "Portfólio", image: "/img-supressao.jpg" },
] as const;

const fleet = [
  { icon: Settings2, qty: "+200", name: "Equipamentos próprios", detail: "Estrutura preparada para diferentes projetos" },
  { icon: Zap, qty: "100%", name: "Caminhão elétrico XGE95", detail: "Menos emissões e ruído na operação" },
  { icon: HardHat, qty: "Equipe", name: "Operação qualificada", detail: "Profissionais preparados para cada desafio" },
  { icon: Wrench, qty: "Suporte", name: "Atendimento ao projeto", detail: "Manutenção, mobilização e apoio operacional" },
] as const;

const news = [
  {
    date: "Certificação GPTW 2026-2027",
    type: "Pessoas & Cultura",
    title: "A&L Engenharia celebra a conquista da certificação GPTW 2026 e 2027",
    excerpt: "Reconhecimento que reforça o compromisso da empresa com a valorização das pessoas, o bem-estar dos colaboradores e a construção de um excelente ambiente de trabalho.",
    image: "/certificacao-gptw-2026-2027.png",
  },
  {
    date: "Certificação ISO 9001-45001",
    type: "Qualidade & Segurança",
    title: "Bureau Veritas certifica A&L Engenharia nas normas ISO 9001 e ISO 45001",
    excerpt: "Conformidade internacional para execução de pavimentação, terraplenagem, civil, viárias, supressão vegetal e serviços de escavação, carga e transporte de estéril e minério.",
    image: "/certificacao-iso-9001-45001.png",
  },
  {
    date: "Projeto S11D",
    type: "Obras",
    title: "Preparação de áreas operacionais para o Plano de Chuvas",
    excerpt: "Britagem de material, regularização de platô e compactação com controle técnico de capacidade e estabilidade.",
    image: "/plano-de-chuvas.jpg",
  },
  {
    date: "Inovação na frota",
    type: "Tecnologia limpa",
    title: "Caminhão 100% elétrico XGE95 reforça uma mineração mais responsável",
    excerpt: "Uma operação mais limpa, silenciosa e produtiva, com redução de emissões de carbono e de poluentes.",
    image: "/frota-ael.jpg",
  },
  {
    date: "Segurança todos os dias",
    type: "Liderança",
    title: "Manual da Liderança Responsável integra a admissão de novos líderes",
    excerpt: "Princípios e responsabilidades para uma liderança segura, ética, sustentável e orientada à alta performance.",
    image: "/equipe-ael.jpg",
  },
] as const;

function Counter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (reduceMotion) return;
    const duration = 1400;
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCurrent(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion, value]);

  return (
    <span>
      {prefix}
      {current}
      {suffix}
    </span>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <span />
      {children}
    </div>
  );
}

function CompanyVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (iframeRef.current?.contentWindow) {
              iframeRef.current.contentWindow.postMessage(
                JSON.stringify({ event: "command", func: "playVideo", args: "" }),
                "*"
              );
            }
          } else {
            setIsInView(false);
            if (iframeRef.current?.contentWindow) {
              iframeRef.current.contentWindow.postMessage(
                JSON.stringify({ event: "command", func: "pauseVideo", args: "" }),
                "*"
              );
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleIframeLoad = () => {
    if (isInView && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: "command", func: "playVideo", args: "" }),
        "*"
      );
    }
  };

  return (
    <div ref={containerRef} className="company-image">
      <iframe
        ref={iframeRef}
        src="https://www.youtube.com/embed/Vx4tOc8MU3E?enablejsapi=1&autoplay=1&mute=1&rel=0"
        title="Vídeo institucional A&L Engenharia"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        onLoad={handleIframeLoad}
      />
      <div className="image-caption">
        <span>20</span>
        <p><strong>anos</strong> construindo confiança</p>
      </div>
    </div>
  );
}

const teamPhotos = [
  { src: "/equipe-foto-1.jpg", title: "Operação e Segurança em Campo", subtitle: "Equipes preparadas com EPIs de alta proteção" },
  { src: "/equipe-foto-2.jpg", title: "Diálogo Diário de Segurança", subtitle: "Alinhamento e prevenção constante em campo" },
  { src: "/equipe-foto-3.jpg", title: "Compromisso Socioambiental", subtitle: "Preservação e integração no Viveiro de Carajás" },
  { src: "/equipe-foto-4.jpg", title: "Cultura & Valorização das Pessoas", subtitle: "Time reunido celebrando 20 Anos de Solidez" },
  { src: "/equipe-foto-5.jpg", title: "Capacitação & Treinamento", subtitle: "Desenvolvimento técnico e liderança responsável" },
  { src: "/equipe-foto-6.jpg", title: "Orgulho em Fazer Acontecer", subtitle: "Operação e logística com frota própria A&L" },
  { src: "/equipe-ael.jpg", title: "Solidez Construtiva", subtitle: "Mais de 1.000 colaboradores construindo o futuro" },
];

function TeamSideCarousel() {
  const [scrollIndex, setScrollIndex] = useState(0);
  const displayPhotos = useMemo(() => [...teamPhotos, ...teamPhotos, ...teamPhotos], []);

  useEffect(() => {
    const timer = setInterval(() => {
      setScrollIndex((prev) => (prev + 1) % teamPhotos.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setScrollIndex((prev) => (prev <= 0 ? teamPhotos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setScrollIndex((prev) => (prev + 1) % teamPhotos.length);
  };

  return (
    <div className="team-side-section">
      <div className="team-side-header">
        <div>
          <Eyebrow light>Nosso compromisso</Eyebrow>
          <h2 className="team-side-title">#SolidezConstrutiva</h2>
          <p className="team-side-desc">
            Excelência, sustentabilidade e impacto social positivo para atender aos setores público e privado.
          </p>
        </div>
        <div className="team-side-nav">
          <button type="button" onClick={handlePrev} aria-label="Foto anterior da equipe">
            <ChevronLeft size={22} />
          </button>
          <button type="button" onClick={handleNext} aria-label="Próxima foto da equipe">
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      <div className="team-side-slider-container">
        <motion.div
          className="team-side-slider-track"
          animate={{ x: `-${scrollIndex * 344}px` }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
        >
          {displayPhotos.map((photo, idx) => (
            <div key={`${photo.src}-${idx}`} className="team-side-card">
              <div className="team-card-image-box">
                <img src={photo.src} alt={photo.title} />
                <div className="team-card-gradient" />
              </div>
              <div className="team-card-info">
                <small>{photo.subtitle}</small>
                <h3>{photo.title}</h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="team-side-dots">
        {teamPhotos.map((photo, idx) => (
          <button
            key={`dot-${photo.src}`}
            type="button"
            className={idx === (scrollIndex % teamPhotos.length) ? "is-active" : ""}
            onClick={() => setScrollIndex(idx)}
            aria-label={`Ir para a foto ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function ParaMapIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="60" height="60" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M22 14L32 10L42 15L48 24L52 32L46 42L38 48L28 50L18 44L14 34L16 22L22 14Z"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M22 14L32 26L46 24" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 3" />
      <path d="M32 26L28 50" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 3" />
    </svg>
  );
}

function SoccerBallIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00301E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 7l-2.5 2 1 3h3l1-3z" fill="#00301E" opacity="0.12" />
      <path d="M12 7l-2.5 2 1 3h3l1-3z" />
      <path d="M12 7V2" />
      <path d="M9.5 9L5 7" />
      <path d="M10.5 12L7 16" />
      <path d="M13.5 12L17 16" />
      <path d="M14.5 9L19 7" />
    </svg>
  );
}

const aelTimelineData = [
  { id: "2006", year: "2006", title: "Fundação", text: "Em 7 de junho, nasce a A&L Engenharia em Parauapebas com foco em trabalho e solidez.", color: "#00301E" },
  { id: "2012", year: "2012", title: "50 equipamentos", text: "Frota própria atinge a marca de 50 máquinas pesadas de alto desempenho.", color: "#00E676" },
  { id: "2013", year: "2013", title: "1ª Contrato Vale", subtitle: "Supressão", text: "Primeiro grande contrato com a Vale para serviços de supressão vegetal.", color: "#00301E" },
  { id: "2017", year: "2017", title: "Construção Sede A&L", text: "Implantação da sede própria administrativa e polo operacional em Parauapebas.", color: "#00E676" },
  { id: "2019", year: "2019", title: "1ª Contrato", subtitle: "Infraestrutura Prosap", text: "Ingresso nos projetos de saneamento ambiental e obras viárias do Prosap.", color: "#00301E" },
  { id: "2021", year: "2021", title: "Construção da Usina", subtitle: "de Asfalto A&L", text: "Construção e operacionalização da usina própria de asfalto para pavimentação.", color: "#00E676" },
  { id: "2023", year: "2023", title: "+ 300 Funcionários", text: "Crescimento sustentável superando a marca de 300 colaboradores diretos.", color: "#00301E" },
  { id: "2025-iso", year: "2025", title: "1ª Selo de Qualidade", subtitle: "ISO 9001:2015", text: "Certificação internacional de qualidade concedida pelo Bureau Veritas.", color: "#00E676" },
  { id: "2025-ligga", year: "2025", title: "1ª Contrato", subtitle: "Mineração Ligga", text: "Novo contrato estratégico de lavra e movimentação de minério com a Ligga.", color: "#00301E" },
  { id: "2026", year: "2026", title: "07 Contratos Ativos", text: "20 anos de solidez construtiva consolidando 07 grandes contratos ativos no Pará.", color: "#00E676", highlight: true },
];

function AelInstitutionalTimeline() {
  const [activeId, setActiveId] = useState<string>("2026");

  const activeEvent = useMemo(() => {
    return aelTimelineData.find((item) => item.id === activeId) || aelTimelineData[aelTimelineData.length - 1];
  }, [activeId]);

  return (
    <div className="ael-timeline-wrapper">
      {/* DESKTOP SVG VECTOR CIRCUIT (Exact 1-to-1 match with reference image) */}
      <div className="ael-timeline-desktop-container">
        {/* Faint background machinery overlay on bottom right */}
        <div className="ael-timeline-bg-machinery" />

        <svg className="ael-timeline-svg" viewBox="0 0 1120 540" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* MAIN GREY TRUNK LINES */}
          {/* Main Horizontal Trunk */}
          <line x1="240" y1="270" x2="820" y2="270" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
          {/* Left Vertical Line (2006 -> 2012 -> 2013) */}
          <line x1="240" y1="270" x2="240" y2="470" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
          {/* Right Vertical Line (2025 ISO -> 2025 Ligga -> 2026) */}
          <line x1="820" y1="270" x2="820" y2="70" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />

          {/* === LEFT COLUMN NODES (2006, 2012, 2013) === */}
          {/* 2006 - Fundação (Bottom) */}
          <g className={`ael-node-group ${activeId === "2006" ? "is-active" : ""}`} onClick={() => setActiveId("2006")} onMouseEnter={() => setActiveId("2006")}>
            <line x1="240" y1="470" x2="175" y2="470" stroke="#00301E" strokeWidth="3" />
            <circle cx="175" cy="470" r="5" fill="white" stroke="#00301E" strokeWidth="2.5" />
            {activeId === "2006" && <circle cx="240" cy="470" r="14" fill="rgba(0, 48, 30, 0.25)" />}
            <circle cx="240" cy="470" r="9" fill="#00301E" className="ael-node-dot" />
            <text x="160" y="462" textAnchor="end" className="ael-svg-year">2006</text>
            <text x="160" y="482" textAnchor="end" className="ael-svg-label">Fundação</text>
          </g>

          {/* 2012 - 50 equipamentos (Middle-Left) */}
          <g className={`ael-node-group ${activeId === "2012" ? "is-active" : ""}`} onClick={() => setActiveId("2012")} onMouseEnter={() => setActiveId("2012")}>
            <line x1="240" y1="370" x2="175" y2="370" stroke="#00E676" strokeWidth="3" />
            <circle cx="175" cy="370" r="5" fill="white" stroke="#00E676" strokeWidth="2.5" />
            {activeId === "2012" && <circle cx="240" cy="370" r="14" fill="rgba(0, 230, 118, 0.35)" />}
            <circle cx="240" cy="370" r="9" fill="#00E676" className="ael-node-dot" />
            <text x="160" y="362" textAnchor="end" className="ael-svg-year">2012</text>
            <text x="160" y="382" textAnchor="end" className="ael-svg-label">50 equipamentos</text>
          </g>

          {/* 2013 - 1ª Contrato Vale Supressão (Top-Left Junction) */}
          <g className={`ael-node-group ${activeId === "2013" ? "is-active" : ""}`} onClick={() => setActiveId("2013")} onMouseEnter={() => setActiveId("2013")}>
            <line x1="240" y1="270" x2="175" y2="270" stroke="#00301E" strokeWidth="3" />
            <circle cx="175" cy="270" r="5" fill="white" stroke="#00301E" strokeWidth="2.5" />
            {activeId === "2013" && <circle cx="240" cy="270" r="14" fill="rgba(0, 48, 30, 0.25)" />}
            <circle cx="240" cy="270" r="9" fill="#00301E" className="ael-node-dot" />
            <text x="160" y="252" textAnchor="end" className="ael-svg-year">2013</text>
            <text x="160" y="272" textAnchor="end" className="ael-svg-label">1ª Contrato Vale</text>
            <text x="160" y="288" textAnchor="end" className="ael-svg-label">Supressão</text>
          </g>

          {/* === MIDDLE TRUNK NODES (2017, 2019, 2021, 2023) === */}
          {/* 2017 - Construção Sede A&L (Extends UP) */}
          <g className={`ael-node-group ${activeId === "2017" ? "is-active" : ""}`} onClick={() => setActiveId("2017")} onMouseEnter={() => setActiveId("2017")}>
            <line x1="380" y1="270" x2="380" y2="195" stroke="#00E676" strokeWidth="3" />
            <circle cx="380" cy="195" r="5" fill="white" stroke="#00E676" strokeWidth="2.5" />
            {activeId === "2017" && <circle cx="380" cy="270" r="14" fill="rgba(0, 230, 118, 0.35)" />}
            <circle cx="380" cy="270" r="9" fill="#00E676" className="ael-node-dot" />
            <text x="380" y="152" textAnchor="middle" className="ael-svg-year">2017</text>
            <text x="380" y="172" textAnchor="middle" className="ael-svg-label">Construção Sede A&L</text>
          </g>

          {/* 2019 - 1ª Contrato Infraestrutura Prosap (Extends DOWN) */}
          <g className={`ael-node-group ${activeId === "2019" ? "is-active" : ""}`} onClick={() => setActiveId("2019")} onMouseEnter={() => setActiveId("2019")}>
            <line x1="495" y1="270" x2="495" y2="345" stroke="#00301E" strokeWidth="3" />
            <circle cx="495" cy="345" r="5" fill="white" stroke="#00301E" strokeWidth="2.5" />
            {activeId === "2019" && <circle cx="495" cy="270" r="14" fill="rgba(0, 48, 30, 0.25)" />}
            <circle cx="495" cy="270" r="9" fill="#00301E" className="ael-node-dot" />
            <text x="495" y="375" textAnchor="middle" className="ael-svg-year">2019</text>
            <text x="495" y="395" textAnchor="middle" className="ael-svg-label">1ª Contrato</text>
            <text x="495" y="411" textAnchor="middle" className="ael-svg-label">Infraestrutura Prosap</text>
          </g>

          {/* 2021 - Construção da Usina de Asfalto A&L (Extends UP) */}
          <g className={`ael-node-group ${activeId === "2021" ? "is-active" : ""}`} onClick={() => setActiveId("2021")} onMouseEnter={() => setActiveId("2021")}>
            <line x1="610" y1="270" x2="610" y2="195" stroke="#00E676" strokeWidth="3" />
            <circle cx="610" cy="195" r="5" fill="white" stroke="#00E676" strokeWidth="2.5" />
            {activeId === "2021" && <circle cx="610" cy="270" r="14" fill="rgba(0, 230, 118, 0.35)" />}
            <circle cx="610" cy="270" r="9" fill="#00E676" className="ael-node-dot" />
            <text x="610" y="136" textAnchor="middle" className="ael-svg-year">2021</text>
            <text x="610" y="156" textAnchor="middle" className="ael-svg-label">Construção da Usina</text>
            <text x="610" y="172" textAnchor="middle" className="ael-svg-label">de Asfalto A&L</text>
          </g>

          {/* 2023 - + 300 Funcionários (Extends DOWN) */}
          <g className={`ael-node-group ${activeId === "2023" ? "is-active" : ""}`} onClick={() => setActiveId("2023")} onMouseEnter={() => setActiveId("2023")}>
            <line x1="725" y1="270" x2="725" y2="345" stroke="#00301E" strokeWidth="3" />
            <circle cx="725" cy="345" r="5" fill="white" stroke="#00301E" strokeWidth="2.5" />
            {activeId === "2023" && <circle cx="725" cy="270" r="14" fill="rgba(0, 48, 30, 0.25)" />}
            <circle cx="725" cy="270" r="9" fill="#00301E" className="ael-node-dot" />
            <text x="725" y="375" textAnchor="middle" className="ael-svg-year">2023</text>
            <text x="725" y="395" textAnchor="middle" className="ael-svg-label">+ 300 Funcionários</text>
          </g>

          {/* === RIGHT COLUMN NODES (2025 ISO, 2025 Ligga, 2026) === */}
          {/* 2025 - 1ª Selo de Qualidade ISO 9001:2015 (Bottom-Right Junction) */}
          <g className={`ael-node-group ${activeId === "2025-iso" ? "is-active" : ""}`} onClick={() => setActiveId("2025-iso")} onMouseEnter={() => setActiveId("2025-iso")}>
            <line x1="820" y1="270" x2="885" y2="270" stroke="#00E676" strokeWidth="3" />
            <circle cx="885" cy="270" r="5" fill="white" stroke="#00E676" strokeWidth="2.5" />
            {activeId === "2025-iso" && <circle cx="820" cy="270" r="14" fill="rgba(0, 230, 118, 0.35)" />}
            <circle cx="820" cy="270" r="9" fill="#00E676" className="ael-node-dot" />
            <text x="900" y="260" textAnchor="start" className="ael-svg-year">2025</text>
            <text x="900" y="280" textAnchor="start" className="ael-svg-label">1ª Selo de Qualidade</text>
            <text x="900" y="296" textAnchor="start" className="ael-svg-label">ISO 9001:2015</text>
          </g>

          {/* 2025 - 1ª Contrato Mineração Ligga (Middle-Right) */}
          <g className={`ael-node-group ${activeId === "2025-ligga" ? "is-active" : ""}`} onClick={() => setActiveId("2025-ligga")} onMouseEnter={() => setActiveId("2025-ligga")}>
            <line x1="820" y1="170" x2="885" y2="170" stroke="#00301E" strokeWidth="3" />
            <circle cx="885" cy="170" r="5" fill="white" stroke="#00301E" strokeWidth="2.5" />
            {activeId === "2025-ligga" && <circle cx="820" cy="170" r="14" fill="rgba(0, 48, 30, 0.25)" />}
            <circle cx="820" cy="170" r="9" fill="#00301E" className="ael-node-dot" />
            <text x="900" y="152" textAnchor="start" className="ael-svg-year">2025</text>
            <text x="900" y="172" textAnchor="start" className="ael-svg-label">1ª Contrato</text>
            <text x="900" y="188" textAnchor="start" className="ael-svg-label">Mineração Ligga</text>
          </g>

          {/* 2026 - 07 Contratos Ativos (Top-Right Active Highlight) */}
          <g className={`ael-node-group is-highlight ${activeId === "2026" ? "is-active" : ""}`} onClick={() => setActiveId("2026")} onMouseEnter={() => setActiveId("2026")}>
            <line x1="820" y1="70" x2="885" y2="70" stroke="#00E676" strokeWidth="3" />
            <circle cx="885" cy="70" r="5" fill="white" stroke="#00E676" strokeWidth="2.5" />
            {activeId === "2026" && <circle cx="820" cy="70" r="17" fill="rgba(0, 230, 118, 0.35)" />}
            <circle cx="820" cy="70" r="11" fill="#00E676" className="ael-node-dot" />
            <text x="900" y="60" textAnchor="start" className="ael-svg-year is-green">2026</text>
            <text x="900" y="80" textAnchor="start" className="ael-svg-label">07 Contratos Ativos</text>
          </g>
        </svg>

        {/* Hover / Click Info Box overlay at bottom */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeEvent.id}
            className="ael-timeline-info-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <span className="ael-info-badge" style={{ backgroundColor: activeEvent.color }}>{activeEvent.year}</span>
            <div className="ael-info-content">
              <h4>{activeEvent.title} {activeEvent.subtitle ? `· ${activeEvent.subtitle}` : ""}</h4>
              <p>{activeEvent.text}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* MOBILE RESPONSIVE VERTICAL TIMELINE LIST (< 900px) */}
      <div className="ael-timeline-mobile">
        <div className="ael-mobile-track-line" />
        <div className="ael-mobile-events">
          {aelTimelineData.map((item) => (
            <div
              key={item.id}
              className={`ael-mobile-card ${item.highlight ? "is-highlight" : ""} ${activeId === item.id ? "is-active" : ""}`}
              onClick={() => setActiveId(item.id)}
            >
              <div className="ael-mobile-dot" style={{ backgroundColor: item.color }} />
              <div className="ael-mobile-body">
                <span className="ael-mobile-year" style={{ color: item.highlight ? "#00E676" : item.color }}>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null);
  const [projectFilter, setProjectFilter] = useState("Todos");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [talentSubmitted, setTalentSubmitted] = useState(false);
  const [talentSubmitting, setTalentSubmitting] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const reduceMotion = useReducedMotion();



  const filteredProjects = projectFilter === "Todos"
    ? projects
    : projects.filter((project) => project.category === projectFilter);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const reveal = useMemo(
    () => ({
      initial: reduceMotion ? false : { opacity: 0, y: 26 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.22 },
      transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
    }),
    [reduceMotion],
  );

  return (
    <main>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "A&L Engenharia",
            description: "Empresa paraense de engenharia para mineração e infraestrutura, com atuação em supressão vegetal, drenagem, terraplanagem, pavimentação asfáltica e locação de equipamentos.",
            foundingDate: "2006-06-07",
            slogan: "20 anos de Solidez Construtiva",
            url: "https://www.aelengenharia.com.br",
            sameAs: ["https://www.linkedin.com/company/aelengenharia/"],
            telephone: "+55 94 3346-8879",
            email: "comercial@aelservicos.com.br",
            address: { "@type": "PostalAddress", streetAddress: "Av. Dr. Alfredo Amâncio Filho, Qd 314 - Lote 03, Cidade Jardim", addressLocality: "Parauapebas", addressRegion: "PA", addressCountry: "BR" },
          }),
        }}
      />

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#inicio" aria-label="A&L Engenharia — início">
          <img src="/ael-logo-oficial.png" alt="A&L Engenharia" />
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <button
          className="menu-button"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            aria-label="Navegação móvel"
          >
            {navigation.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label} <ChevronRight size={18} />
              </a>
            ))}
          </motion.nav>
        )}
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true">
          <video autoPlay muted loop playsInline poster="/ael-20-anos.png">
            <source src="/ael-hero.mp4" type="video/mp4" />
          </video>
          <div className="hero-scan" />
        </div>
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />

        <div className="hero-content" id="conteudo">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18 }}
          >
            <div className="hero-kicker">
              <span className="live-dot" />
              Engenharia genuinamente paraense
            </div>
            <h1 id="hero-title">
              <span>20 anos de</span>
              solidez construtiva.
            </h1>
            <p>
              Soluções completas em engenharia para mineração e infraestrutura, com compromisso,
              segurança, qualidade e responsabilidade em cada projeto.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#empresa">
                Conheça nossa história <ArrowRight size={18} />
              </a>
              <a className="button button-ghost" href="#contato">
                Solicite um orçamento <MoveUpRight size={18} />
              </a>
            </div>
          </motion.div>


        </div>

        <div className="hero-bottom">
          <div className="location-pill">
            <span>Base operacional</span>
            <strong>Parauapebas · Pará · Brasil</strong>
          </div>
          <a href="#numeros" className="scroll-cue" aria-label="Role para explorar">
            <span>Explore</span>
            <ArrowDown size={17} />
          </a>
          <div className="hero-proof">
            <ShieldCheck size={19} />
            Segurança, qualidade e entrega
          </div>
        </div>
      </section>

      <section className="numbers" id="numeros" aria-label="A&L em números">
        {numbers.map((item, index) => (
          <motion.article key={item.label} {...reveal} transition={{ ...reveal.transition, delay: index * 0.04 }}>
            <strong>
              <Counter
                value={item.value}
                prefix={"prefix" in item ? item.prefix : undefined}
                suffix={"suffix" in item ? item.suffix : undefined}
              />
            </strong>
            <span>{item.label}</span>
          </motion.article>
        ))}
      </section>

      <section className="company section-shell" id="empresa">
        <motion.div className="section-heading" {...reveal}>
          <div>
            <Eyebrow>Quem somos</Eyebrow>
            <h2>Engenharia de verdade.<br />Resultados que permanecem.</h2>
          </div>
          <p>
            Desde 7 de junho de 2006, somos uma empresa genuinamente paraense que contribui para a
            transformação e o desenvolvimento da região com profissionalismo, simplicidade e
            excelência técnica. Em 2026, celebramos 20 anos de Solidez Construtiva.
          </p>
        </motion.div>

        <motion.div className="company-stage" {...reveal}>
          <CompanyVideo />
          <div className="company-content">
            <span className="watermark">A&amp;L</span>
            <p className="company-lead">
              Conhecimento regional aliado a tecnologias avançadas de gestão e operação.
            </p>
            <div className="principles">
              {["Desenvolvimento da mão de obra local", "Profissionalismo e simplicidade", "Soluções eficientes e sustentáveis"].map(
                (item) => (
                  <div key={item}>
                    <CircleCheck size={18} />
                    {item}
                  </div>
                ),
              )}
            </div>
            <a className="text-link" href="#historia">
              Nossa trajetória <ArrowRight size={17} />
            </a>
          </div>
        </motion.div>
      </section>

      <section className="locations-band" id="onde-estamos">
        <div className="section-shell locations-layout">
          <motion.div className="locations-copy" {...reveal}>
            <Eyebrow light>Onde estamos</Eyebrow>
            <h2>Presença que transforma<br />o sul do Pará.</h2>
            <p>
              Atuamos em uma região estratégica para o desenvolvimento econômico e industrial do
              estado. Levamos soluções em engenharia que contribuem diretamente para o avanço da
              infraestrutura local, sempre com eficiência, segurança e responsabilidade.
            </p>
            <div className="location-list">
              {locations.map((location, index) => (
                <span key={location}><b>0{index + 1}</b>{location}</span>
              ))}
            </div>
          </motion.div>
          <motion.div className="map-card" {...reveal}>
            <img src="/mapa-brasil-para.png" alt="Mapa do Brasil com o Pará em destaque" />
            <div><MapPin size={18} /><span><small>Estado do Pará</small><strong>Atuação regional estratégica</strong></span></div>
          </motion.div>
        </div>
      </section>

      <section className="values section-shell" id="valores">
        <motion.div className="section-heading" {...reveal}>
          <div><Eyebrow>Nossos valores</Eyebrow><h2>Princípios presentes<br />em cada operação.</h2></div>
          <p>Nosso jeito de trabalhar conecta pessoas, segurança, excelência e responsabilidade com o desenvolvimento das regiões onde atuamos.</p>
        </motion.div>
        <div className="values-grid">
          {companyValues.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.article key={value.title} {...reveal} transition={{ ...reveal.transition, delay: index * 0.05 }}>
                <div className="values-card-top">
                  <div className="value-icon-box">
                    <Icon size={26} strokeWidth={2} />
                  </div>
                  <span className="value-number">0{index + 1}</span>
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="history section-shell" id="historia">
        <motion.div className="section-heading" {...reveal}>
          <div>
            <Eyebrow>Nossa trajetória</Eyebrow>
            <h2>O tempo confirma<br />o que construímos.</h2>
          </div>
          <p>
            Crescemos com consistência, mantendo a proximidade com o cliente e a responsabilidade
            com cada entrega. Nossa história é feita de pessoas, máquinas e relações duradouras.
          </p>
        </motion.div>
        
        <motion.div {...reveal}>
          <AelInstitutionalTimeline />
        </motion.div>
      </section>

      <section className="featured-project section-shell" id="obras">
        <motion.div className="project-visual" {...reveal}>
          <img src="/plano-de-chuvas.jpg" alt="Operação no Plano de Chuvas da A&L Engenharia no Projeto S11D" />
          <div className="project-index">CASO DE SUCESSO · S11D</div>
        </motion.div>
        <motion.div className="project-copy" {...reveal}>
          <Eyebrow>Obra em destaque</Eyebrow>
          <span className="project-location">Canaã dos Carajás · Mineração</span>
          <h2>Engenharia preparada<br />para o período de chuvas.</h2>
          <p>
            No Projeto S11D, terraplanagem e obras civis preparam áreas operacionais para o Plano de
            Chuvas, com foco em desempenho, qualidade técnica e mitigação de riscos.
          </p>
          <div className="project-metrics">
            <div><strong>Britagem</strong><span>material para reforço de base</span></div>
            <div><strong>Regularização</strong><span>preparação técnica do platô</span></div>
            <div><strong>Compactação</strong><span>área para operação de guindaste</span></div>
            <div><strong>Controle</strong><span>capacidade de suporte e estabilidade</span></div>
          </div>
          <a className="button button-dark" href={linkedinUrl} target="_blank" rel="noreferrer">
            Ver atualização no LinkedIn <MoveUpRight size={18} />
          </a>
        </motion.div>
      </section>

      <section className="portfolio" id="obras-completas">
        <div className="section-shell">
          <motion.div className="section-heading" {...reveal}>
            <div>
              <Eyebrow>Portfólio de obras</Eyebrow>
              <h2>Obras que deixam<br />uma marca positiva.</h2>
            </div>
            <p>
              Explore uma seleção representativa das nossas frentes de atuação. Na versão final,
              cada projeto poderá reunir galeria, mapa, linha do tempo, indicadores e documentos.
            </p>
          </motion.div>

          <div className="filter-row" role="group" aria-label="Filtrar projetos por especialidade">
            {["Todos", "Supressão Vegetal", "Pavimentação", "Construção Civil", "Terraplenagem", "Mineração", "Diques e Barragens"].map(
              (filter) => (
                <button
                  key={filter}
                  className={projectFilter === filter ? "is-active" : ""}
                  type="button"
                  onClick={() => setProjectFilter(filter)}
                >
                  {filter}
                </button>
              ),
            )}
          </div>

          <motion.div className="project-grid" layout>
            {filteredProjects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
              >
                <div className="project-card-media">
                  <img
                    src={project.image}
                    alt={`Registro de ${project.title}`}
                  />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <button type="button" aria-label={`Abrir ${project.title}`}>
                    <MoveUpRight size={20} />
                  </button>
                </div>
                <div className="project-card-copy">
                  <div><span>{project.place}</span><span>{project.status}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>



      <section className="fleet" id="frota">
        <div className="section-shell fleet-layout">
          <motion.div className="fleet-intro" {...reveal}>
            <Eyebrow light>Frota própria</Eyebrow>
            <h2>Potência para<br />fazer acontecer.</h2>
            <p>
              Equipamentos selecionados para produtividade, disponibilidade e segurança. A chegada
              do caminhão XGE95 100% elétrico reforça uma operação mais limpa, silenciosa e responsável.
            </p>
            <a className="button button-primary" href="#contato">
              Conheça a frota <ArrowRight size={18} />
            </a>
          </motion.div>
          <div className="fleet-cards">
            {fleet.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article key={item.name} {...reveal} transition={{ ...reveal.transition, delay: index * 0.06 }}>
                  <Icon size={29} strokeWidth={1.5} />
                  <strong>{item.qty}</strong>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="clients" id="clientes">
        <div className="section-shell">
          <motion.div className="section-heading" {...reveal}>
            <div>
              <Eyebrow>Relações de confiança</Eyebrow>
              <h2>Clientes &amp; Fornecedores<br />que movem grandes projetos.</h2>
            </div>
            <p>
              Relações construídas com proximidade, transparência e foco no resultado. Empresas de
              mineração, tecnologia, órgãos públicos e construção confiam na capacidade operacional da A&amp;L.
            </p>
          </motion.div>
        </div>

        <motion.div className="partners-marquee-wrapper" {...reveal}>
          <div className="partners-marquee-container" aria-label="Principais parceiros e fornecedores da A&L Engenharia">
            <div className="partners-marquee-track partners-marquee-track-forward">
              {[...partners, ...partners, ...partners, ...partners].map((partner, index) => (
                <article className="partner-card" key={`fwd-${partner.name}-${index}`}>
                  <div className="partner-card-logo-box">
                    <img src={partner.logo} alt={`Logo ${partner.name}`} loading="lazy" />
                  </div>
                  <div className="partner-card-meta">
                    <span className="partner-name">{partner.name}</span>
                    <small className="partner-tag">{partner.tag}</small>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="section-shell">
          <motion.blockquote {...reveal}>
            <span>“</span>
            <p>Confiança é o resultado de fazer o certo, todos os dias, em cada frente de trabalho.</p>
            <footer>A&amp;L Engenharia · Compromisso institucional</footer>
          </motion.blockquote>
        </div>
      </section>

      <section className="social-impact" id="compromisso">
        <div className="section-shell">
          <motion.div className="section-heading" {...reveal}>
            <div>
              <Eyebrow>Compromisso institucional</Eyebrow>
              <h2>Empresa com<br />compromisso.</h2>
            </div>
            <p>
              Atuamos com os mais altos padrões de gestão, valorização das pessoas e excelência operacional,
              sustentados por certificações de qualidade, gestão humana e inclusão social.
            </p>
          </motion.div>

          <div className="social-lead-grid">
            {/* LEFT COLUMN: DARK GREEN CARD WITH STAT & PARÁ MAP */}
            <motion.div className="local-investment-card" {...reveal}>
              <div className="local-investment-header">
                <img src="/para-map-official.png" alt="Mapa do Estado do Pará" className="para-map-icon-img" />
              </div>
              <div className="local-investment-body">
                <span className="investment-label">CERCA DE</span>
                <strong className="investment-stat">95%</strong>
                <p>
                  dos custos operacionais são destinados ao estado do Pará, fortalecendo a economia local e o desenvolvimento regional.
                </p>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: 2x2 GRID OF WHITE CARDS WITH SIDE-BY-SIDE LOGOS */}
            <div className="social-programs-grid">
              {/* CARD 01: GPTW */}
              <motion.article className="commitment-card-row" {...reveal} transition={{ ...reveal.transition, delay: 0.05 }}>
                <div className="commitment-card-top">
                  <span className="card-badge-num">01</span>
                </div>
                <div className="commitment-card-body">
                  <div className="commitment-logo-side">
                    <img src="/gptw-certified-logo.jpg" alt="Great Place to Work Certificada 2026-2027" className="gptw-logo-side-img" />
                  </div>
                  <div className="commitment-card-content">
                    <h3>Great Place to Work</h3>
                    <span className="commitment-subtitle">Certificada GPTW 2026 - 2027</span>
                    <p>
                      A A&amp;L Engenharia celebra a conquista da certificação GPTW 2026 e 2027, reconhecimento que reforça o compromisso da empresa com a valorização das pessoas, o bem-estar dos colaboradores e a construção de um excelente ambiente de trabalho.
                    </p>
                  </div>
                </div>
              </motion.article>

              {/* CARD 02: CERTIFICAÇÕES ISO */}
              <motion.article className="commitment-card-row" {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
                <div className="commitment-card-top">
                  <span className="card-badge-num">02</span>
                </div>
                <div className="commitment-card-body">
                  <div className="commitment-logo-side">
                    <img src="/iso-certified-logo.png" alt="Certificações ISO 9001:2015 | ISO 45001:2018 Bureau Veritas" className="iso-logo-side-img" />
                  </div>
                  <div className="commitment-card-content">
                    <h3>Certificações ISO</h3>
                    <span className="commitment-subtitle">ISO 9001:2015 | ISO 45001:2018</span>
                    <p>
                      Bureau Veritas Certification Holding SAS - UK Branch certifica A&amp;L Engenharia conforme os requisitos da norma ISO 9001:2015. Escopo de certificação: execução de obras de pavimentação, terraplenagem, civil, viárias, supressão vegetal e serviços de escavação, carga e transporte de estéril e minério.
                    </p>
                  </div>
                </div>
              </motion.article>

              {/* CARD 03: JOVEM APRENDIZ SENAI */}
              <motion.article className="commitment-card-row" {...reveal} transition={{ ...reveal.transition, delay: 0.15 }}>
                <div className="commitment-card-top">
                  <span className="card-badge-num">03</span>
                </div>
                <div className="commitment-card-body">
                  <div className="commitment-logo-side">
                    <img src="/senai-logo.png" alt="Logo SENAI" className="senai-logo-side-img" />
                  </div>
                  <div className="commitment-card-content">
                    <h3>Programa Jovem Aprendiz</h3>
                    <span className="commitment-subtitle">Parceria com o SENAI</span>
                    <p>
                      Recebemos na matriz da A&amp;L Engenharia novos aprendizes do SENAI, proporcionando a primeira oportunidade profissional, aprendizado técnico e desenvolvimento de novas carreiras.
                    </p>
                  </div>
                </div>
              </motion.article>

              {/* CARD 04: PROJETOS DE FUTEBOL (CARAJÁS EC) */}
              <motion.article className="commitment-card-row" {...reveal} transition={{ ...reveal.transition, delay: 0.2 }}>
                <div className="commitment-card-top">
                  <span className="card-badge-num">04</span>
                </div>
                <div className="commitment-card-body">
                  <div className="commitment-logo-side">
                    <img src="/carajas-ec-logo.png" alt="Carajás Esporte Clube" className="carajas-logo-side-img" />
                  </div>
                  <div className="commitment-card-content">
                    <h3>Projetos de Futebol</h3>
                    <span className="commitment-subtitle">Incentivando o esporte e valores</span>
                    <p>
                      Craque da Bola e da Escola - Carajás Esporte Clube: Integração de crianças em programas esportivos e educacionais.
                    </p>
                  </div>
                </div>
              </motion.article>
            </div>
          </div>
          <TeamSideCarousel />
        </div>
      </section>

      <section className="careers section-shell" id="carreiras">
        <motion.div className="careers-panel" {...reveal}>
          <div>
            <Eyebrow>Carreiras</Eyebrow>
            <h2>Construa sua história<br />com a gente.</h2>
            <p>
              Faça parte do nosso time. Valorizamos talentos locais e pessoas comprometidas com a
              segurança, a excelência e o desenvolvimento da nossa região.
            </p>
            <a className="career-email" href="mailto:rh@aelengenharia.com.br"><Mail size={18} /><span><small>Envie seu currículo</small><strong>rh@aelengenharia.com.br</strong></span></a>
            <div className="hiring-steps">
              {["Cadastro", "Triagem", "Entrevista", "Admissão"].map((step, index) => (
                <span key={step}><b>{index + 1}</b>{step}</span>
              ))}
            </div>
          </div>
          {talentSubmitted ? (
            <div className="talent-form success-card">
              <div className="success-badge">
                <CircleCheck size={44} color="#15803d" />
              </div>
              <h3>Currículo cadastrado com sucesso!</h3>
              <p>
                Agradecemos seu interesse em trabalhar na <strong>A&amp;L Engenharia</strong>. Seus dados e currículo foram registrados e serão analisados pela nossa equipe de RH (<strong>rh@aelengenharia.com.br</strong>).
              </p>
              <button
                className="button button-dark"
                type="button"
                onClick={() => {
                  setTalentSubmitted(false);
                  setResumeFile(null);
                }}
              >
                Cadastrar outro currículo
              </button>
            </div>
          ) : (
            <form
              className="talent-form"
              action="https://formsubmit.co/rh@aelengenharia.com.br"
              method="POST"
              encType="multipart/form-data"
              target="hidden_iframe"
              onSubmit={() => {
                setTalentSubmitting(true);
                setTimeout(() => {
                  setTalentSubmitting(false);
                  setTalentSubmitted(true);
                }, 1000);
              }}
            >
              <input type="hidden" name="_subject" value="Novo Currículo — Banco de Talentos A&L" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <div className="form-title"><BriefcaseBusiness size={22} /><strong>Banco de talentos</strong></div>
              <label>
                Nome completo
                <input type="text" name="Nome" required placeholder="Como podemos chamar você?" />
              </label>
              <label>
                Área de interesse
                <select name="Área de interesse" defaultValue="" required>
                  <option value="" disabled>Selecione uma área</option>
                  <option>Operacional</option>
                  <option>Engenharia</option>
                  <option>Administrativo</option>
                  <option>Segurança</option>
                </select>
              </label>
              <label className={`upload-field ${resumeFile ? "has-file" : ""}`}>
                {resumeFile ? (
                  <>
                    <CircleCheck size={22} color="#15803d" />
                    <span>
                      <strong>{resumeFile.name}</strong>
                      <small>{(resumeFile.size / (1024 * 1024)).toFixed(2)} MB · Arquivo anexado (Clique para alterar)</small>
                    </span>
                  </>
                ) : (
                  <>
                    <Upload size={20} />
                    <span>
                      <strong>Envie seu currículo</strong>
                      <small>PDF ou DOC · até 10 MB</small>
                    </span>
                  </>
                )}
                <input
                  type="file"
                  name="attachment"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(event) => {
                    if (event.target.files && event.target.files[0]) {
                      setResumeFile(event.target.files[0]);
                    }
                  }}
                />
              </label>
              <button className="button button-dark" type="submit" disabled={talentSubmitting}>
                {talentSubmitting ? "Enviando currículo..." : "Cadastrar no banco de talentos"} <ArrowRight size={17} />
              </button>
            </form>
          )}
        </motion.div>
      </section>

      <section className="news" id="noticias">
        <div className="section-shell">
          <motion.div className="news-heading" {...reveal}>
            <div><Eyebrow>Atualizações A&amp;L</Eyebrow><h2>Engenharia em movimento.</h2></div>
            <a className="text-link" href={linkedinUrl} target="_blank" rel="noreferrer">Acompanhe no LinkedIn <MoveUpRight size={17} /></a>
          </motion.div>
          <div className="news-grid">
            {news.map((item, index) => (
              <motion.article key={item.title} {...reveal} transition={{ ...reveal.transition, delay: index * 0.06 }}>
                <div className="news-image">
                  <img src={item.image} alt="" />
                  <span>{item.type}</span>
                </div>
                <div className="news-copy">
                  <time><CalendarDays size={14} />{item.date}</time>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <a href={linkedinUrl} target="_blank" rel="noreferrer">Ver no LinkedIn <MoveUpRight size={16} /></a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="section-shell contact-layout">
          <motion.div className="contact-copy" {...reveal}>
            <Eyebrow light>Vamos construir juntos</Eyebrow>
            <h2>Seu próximo grande<br />projeto começa aqui.</h2>
            <p>Conte sobre o desafio. Nossa equipe entra em contato para entender o escopo e indicar o melhor caminho.</p>
            <div className="contact-list">
              <div><MapPin size={20} /><span><small>Endereço</small><strong>Av. Dr. Alfredo Amâncio Filho, Qd 314 - Lote 03, Cidade Jardim · Parauapebas - PA</strong></span></div>
              <div><Phone size={20} /><span><small>Telefones</small><strong>(94) 3346-8879 · 3352-1129</strong></span></div>
              <div><Mail size={20} /><span><small>E-mails</small><strong>ael@aelengenharia.com.br · comercial@aelengenharia.com.br</strong></span></div>
            </div>
          </motion.div>
          {contactSubmitted ? (
            <div className="contact-form success-card">
              <div className="success-badge">
                <CircleCheck size={44} color="#005B3A" />
              </div>
              <h3>Solicitação enviada com sucesso!</h3>
              <p>
                Sua mensagem foi recebida pela nossa equipe comercial (<strong>comercial@aelengenharia.com.br</strong>). Entraremos em contato em breve para conversar sobre o seu projeto.
              </p>
              <button
                className="button button-primary"
                type="button"
                onClick={() => setContactSubmitted(false)}
              >
                Enviar nova mensagem
              </button>
            </div>
          ) : (
            <motion.form
              className="contact-form"
              action="https://formsubmit.co/comercial@aelengenharia.com.br"
              method="POST"
              target="hidden_iframe"
              {...reveal}
              onSubmit={() => {
                setContactSubmitting(true);
                setTimeout(() => {
                  setContactSubmitting(false);
                  setContactSubmitted(true);
                }, 1000);
              }}
            >
              <input type="hidden" name="_subject" value="Nova Solicitação de Projeto / Orçamento — A&L Engenharia" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <div className="form-title"><Send size={22} /><strong>Solicite uma conversa</strong></div>
              <div className="field-grid">
                <label>Nome<input type="text" name="Nome" required placeholder="Seu nome" /></label>
                <label>Empresa<input type="text" name="Empresa" placeholder="Nome da empresa" /></label>
              </div>
              <div className="field-grid">
                <label>E-mail<input type="email" name="E-mail" required placeholder="voce@empresa.com.br" /></label>
                <label>Telefone<input type="tel" name="Telefone" placeholder="(00) 00000-0000" /></label>
              </div>
              <label>Área de interesse<select name="Área de interesse" defaultValue=""><option value="" disabled>Selecione</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label>
              <label>Conte sobre o projeto<textarea name="Mensagem" rows={4} placeholder="Local, escopo, prazo e outras informações importantes" /></label>
              <button className="button button-primary" type="submit" disabled={contactSubmitting}>
                {contactSubmitting ? "Enviando solicitação..." : "Enviar solicitação"} <ArrowRight size={17} />
              </button>
            </motion.form>
          )}
        </div>
      </section>

      <section className="future-band" id="portal">
        <div className="section-shell future-inner">
          <motion.div {...reveal}>
            <Eyebrow light>Ecossistema digital</Eyebrow>
            <h2>Transparência da obra<br />até a tomada de decisão.</h2>
          </motion.div>
          <motion.a className="future-card" href="#contato" {...reveal}>
            <div className="future-card-icon"><Sparkles size={23} /></div>
            <div>
              <small>Fale com a nossa equipe</small>
              <strong>Solicite um orçamento para o seu projeto.</strong>
            </div>
            <ArrowRight size={21} />
          </motion.a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src="/ael-logo-oficial.png" alt="A&L Engenharia" />
            <p>Uma história construída com solidez.<br />Um futuro sustentado pela confiança.</p>
            <span>Parauapebas · Pará · Brasil</span>
          </div>
          <div className="footer-column">
            <strong>Empresa</strong>
            <a href="#empresa">Quem somos</a><a href="#historia">Nossa história</a><a href="#esg">ESG</a><a href="#carreiras">Carreiras</a>
          </div>
          <div className="footer-column">
            <strong>Atuação</strong>
            <a href="#servicos">Serviços</a><a href="#obras">Obras</a><a href="#frota">Frota</a><a href="#clientes">Clientes</a>
          </div>
          <div className="footer-column">
            <strong>Contato comercial</strong>
            <a href="mailto:ael@aelengenharia.com.br">ael@aelengenharia.com.br</a><a href="mailto:comercial@aelengenharia.com.br">comercial@aelengenharia.com.br</a><a href="tel:+559433468879">(94) 3346-8879</a><a href="#contato">Parauapebas - PA</a><a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn A&amp;L</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 A&amp;L Engenharia. Todos os direitos reservados.</span>
          <div><a href="#">Política de privacidade</a><a href="#">LGPD</a><a href="#">Cookies</a></div>
        </div>
      </footer>

      {selectedService && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedService(null)}>
          <motion.section
            className="service-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={() => setSelectedService(null)} aria-label="Fechar">
              <X size={20} />
            </button>
            <div className="service-modal-visual">
              <img src="/ael-operacao-mineracao.png" alt="A&L Engenharia em operação" />
              <span>{selectedService.index}</span>
            </div>
            <div className="service-modal-copy">
              <Eyebrow>{selectedService.tag}</Eyebrow>
              <h2 id="service-modal-title">{selectedService.title}</h2>
              <p>{selectedService.text}</p>
              <div className="modal-benefits">
                {["Planejamento executivo", "Frota própria", "Gestão de segurança", "Acompanhamento por indicadores"].map((benefit) => (
                  <span key={benefit}><CircleCheck size={17} />{benefit}</span>
                ))}
              </div>
              <a className="button button-dark" href="#contato" onClick={() => setSelectedService(null)}>
                Solicitar orçamento <ArrowRight size={17} />
              </a>
            </div>
          </motion.section>
        </div>
      )}


      <iframe name="hidden_iframe" id="hidden_iframe" style={{ display: "none" }} title="hidden_iframe" />
    </main>
  );
}
