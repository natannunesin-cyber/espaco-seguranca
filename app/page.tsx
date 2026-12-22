"use client";

import { useState } from "react";
import {
  ShieldCheck, Menu, X, ArrowRight, Building2, HardHat,
  Stethoscope, ClipboardCheck, FileText, Phone, Mail,
  MapPin, LockKeyhole, HeartPulse, BriefcaseBusiness
} from "lucide-react";

const services = [
  {
    icon: HardHat,
    title: "Segurança do Trabalho",
    description: "Prevenção de riscos, proteção dos trabalhadores e atendimento às normas regulamentadoras."
  },
  {
    icon: Stethoscope,
    title: "Saúde Ocupacional",
    description: "Acompanhamento da saúde dos colaboradores e apoio à gestão ocupacional."
  },
  {
    icon: ClipboardCheck,
    title: "Gestão de Documentos",
    description: "Organização, controle e acompanhamento dos documentos de saúde e segurança."
  },
  {
    icon: HeartPulse,
    title: "Medicina Ocupacional",
    description: "Apoio aos processos de saúde ocupacional, exames e acompanhamento dos colaboradores."
  },
  {
    icon: FileText,
    title: "Programas e Laudos",
    description: "Suporte na elaboração e gestão de documentos técnicos e programas ocupacionais."
  },
  {
    icon: BriefcaseBusiness,
    title: "Gestão Empresarial",
    description: "Apoio às empresas na organização das rotinas e responsabilidades de SST."
  }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <div className="topbar">
        Segurança, saúde e cuidado com pessoas.
        <span>Atendimento empresarial</span>
      </div>

      <header className="header">
        <a href="#inicio" className="brand">
          <div className="brand-icon"><ShieldCheck size={30} /></div>
          <div>
            <strong>ESPAÇO</strong>
            <small>SEGURANÇA DO TRABALHO</small>
          </div>
        </a>

        <nav className="desktop-nav">
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#servicos">Serviços</a>
          <a href="#empresas">Empresas</a>
          <a href="#contato">Contato</a>
        </nav>

        <a href="/login" className="login-button">
          <LockKeyhole size={17} /> Área do Cliente
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-nav">
          <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
          <a href="#empresas" onClick={() => setMenuOpen(false)}>Empresas</a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
          <a href="/login">Área do Cliente</a>
        </nav>
      )}

      <section id="inicio" className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <ShieldCheck size={17} /> Cuidado e prevenção para sua empresa
          </span>

          <h1>
            Segurança no trabalho.
            <span>Cuidado com pessoas.</span>
          </h1>

          <p>
            Soluções em Segurança e Saúde do Trabalho para empresas
            que valorizam seus colaboradores, a prevenção e a gestão responsável.
          </p>

          <div className="hero-actions">
            <a href="#contato" className="primary-button">
              Fale com nossa equipe <ArrowRight size={18} />
            </a>
            <a href="#servicos" className="secondary-button">
              Conheça os serviços
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-icon"><ShieldCheck size={68} /></div>
          <span>ESPAÇO SST</span>
          <h2>Segurança e saúde para sua empresa.</h2>
          <p>Prevenção, cuidado e gestão em um só lugar.</p>
          <div className="visual-line"></div>
          <div className="visual-footer">
            <span>Proteção</span>
            <span>Prevenção</span>
            <span>Responsabilidade</span>
          </div>
        </div>
      </section>

      <section id="sobre" className="about section">
        <div className="section-label">QUEM SOMOS</div>
        <h2>Cuidar de pessoas também é cuidar de empresas.</h2>
        <p>
          A ESPAÇO Segurança do Trabalho oferece soluções voltadas à
          segurança e saúde ocupacional, contribuindo para ambientes
          de trabalho mais seguros e para uma gestão empresarial organizada.
        </p>
      </section>

      <section id="servicos" className="services section">
        <div className="section-label">NOSSAS SOLUÇÕES</div>
        <h2>Serviços especializados para sua empresa</h2>
        <p className="section-description">
          Apoio técnico e organização para a gestão de Segurança e Saúde do Trabalho.
        </p>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <div className="service-icon"><Icon size={28} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="empresas" className="companies">
        <div>
          <div className="section-label light">ÁREA EXCLUSIVA</div>
          <h2>Sua empresa conectada à ESPAÇO.</h2>
          <p>
            Acesse a área do cliente para acompanhar os documentos
            e informações disponibilizados para sua empresa.
          </p>
          <a href="/login" className="light-button">
            <LockKeyhole size={18} /> Acessar Área do Cliente
          </a>
        </div>
        <div className="company-icon"><Building2 size={100} /></div>
      </section>

      <section id="contato" className="contact section">
        <div className="section-label">FALE CONOSCO</div>
        <h2>Estamos prontos para atender sua empresa.</h2>
        <p>
          Entre em contato com nossa equipe para conhecer nossas soluções
          em Segurança e Saúde do Trabalho.
        </p>

        <div className="contact-grid">
          <div><Phone size={23} /><strong>Telefone</strong><span>Adicionar telefone de contato</span></div>
          <div><Mail size={23} /><strong>E-mail</strong><span>Adicionar e-mail de contato</span></div>
          <div><MapPin size={23} /><strong>Localização</strong><span>Adicionar endereço</span></div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <ShieldCheck size={28} />
          <strong>ESPAÇO Segurança do Trabalho</strong>
        </div>
        <p>Segurança, saúde e cuidado com pessoas.</p>
        <span>© {new Date().getFullYear()} ESPAÇO. Todos os direitos reservados.</span>
      </footer>

      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #26372d; }
        a { text-decoration: none; }
        .topbar { background: #104d31; color: white; padding: 11px 6%; display: flex; justify-content: space-between; font-size: 12px; }
        .header { height: 82px; padding: 0 6%; display: flex; align-items: center; justify-content: space-between; background: white; border-bottom: 1px solid #e7eee9; position: sticky; top: 0; z-index: 10; }
        .brand { display: flex; align-items: center; gap: 12px; color: #104d31; }
        .brand-icon { width: 48px; height: 48px; border-radius: 12px; display: grid; place-items: center; background: #0d562b; color: white; }
        .brand strong { display: block; font-size: 22px; letter-spacing: 1px; }
        .brand small { display: block; font-size: 9px; letter-spacing: 2px; color: #66766c; margin-top: 3px; }
        .desktop-nav { display: flex; gap: 28px; }
        .desktop-nav a { color: #35483b; font-size: 14px; font-weight: bold; }
        .desktop-nav a:hover { color: #20854b; }
        .login-button, .primary-button { background: #0d562b; color: white; padding: 14px 19px; border-radius: 8px; display: inline-flex; align-items: center; gap: 9px; font-weight: bold; font-size: 14px; }
        .login-button:hover, .primary-button:hover { background: #176c3b; }
        .mobile-toggle, .mobile-nav { display: none; }
        .hero { background: #f2f7f3; padding: 90px 8%; display: grid; grid-template-columns: 1.1fr .9fr; gap: 65px; align-items: center; }
        .eyebrow { display: inline-flex; gap: 8px; align-items: center; color: #176c3b; background: white; border: 1px solid #d6e9dc; border-radius: 30px; padding: 11px 16px; font-size: 12px; font-weight: bold; }
        .hero h1 { color: #153d2a; font-size: clamp(38px, 5vw, 62px); line-height: 1.12; margin: 25px 0; }
        .hero h1 span { display: block; color: #20854b; }
        .hero-content > p { max-width: 580px; font-size: 18px; line-height: 1.8; color: #64736a; }
        .hero-actions { display: flex; flex-wrap: wrap; gap: 13px; margin-top: 32px; }
        .secondary-button { border: 1px solid #cbd8cf; background: white; color: #17472d; padding: 14px 19px; border-radius: 8px; font-weight: bold; font-size: 14px; }
        .hero-visual { background: linear-gradient(145deg, #164d32, #0b3522); color: white; padding: 42px; border-radius: 26px; min-height: 340px; box-shadow: 0 25px 55px #17472d25; }
        .visual-icon { margin-bottom: 25px; }
        .hero-visual > span { font-size: 12px; letter-spacing: 3px; color: #b8ddc5; }
        .hero-visual h2 { font-size: 32px; line-height: 1.25; margin: 18px 0; }
        .hero-visual p { color: #d0e4d6; line-height: 1.6; }
        .visual-line { height: 1px; background: #ffffff40; margin: 30px 0 18px; }
        .visual-footer { display: flex; justify-content: space-between; gap: 8px; font-size: 11px; color: #d0e4d6; }
        .section { padding: 85px 8%; text-align: center; }
        .section-label { color: #20854b; font-size: 12px; font-weight: bold; letter-spacing: 2px; margin-bottom: 15px; }
        .section h2 { font-size: clamp(28px, 3vw, 40px); color: #153d2a; margin: 0 auto 18px; max-width: 780px; }
        .about > p, .contact > p { max-width: 760px; margin: 0 auto; line-height: 1.9; color: #68776d; font-size: 16px; }
        .services { background: #f7faf8; }
        .section-description { color: #68776d; margin-bottom: 40px; }
        .service-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; text-align: left; margin-top: 42px; }
        .service-card { background: white; border: 1px solid #e5eee8; border-radius: 15px; padding: 28px; transition: transform .2s, box-shadow .2s; }
        .service-card:hover { transform: translateY(-5px); box-shadow: 0 15px 35px #17472d12; }
        .service-icon { width: 54px; height: 54px; display: grid; place-items: center; color: #176c3b; background: #eaf4ed; border-radius: 12px; }
        .service-card h3 { color: #17472d; font-size: 18px; margin: 20px 0 10px; }
        .service-card p { color: #718077; line-height: 1.7; font-size: 14px; margin: 0; }
        .companies { padding: 70px 10%; background: #104d31; color: white; display: flex; align-items: center; justify-content: space-between; gap: 35px; }
        .companies > div:first-child { max-width: 650px; }
        .section-label.light { color: #b8ddc5; }
        .companies h2 { font-size: clamp(30px, 4vw, 43px); margin: 0 0 15px; }
        .companies p { color: #d5e7da; line-height: 1.8; }
        .light-button { display: inline-flex; align-items: center; gap: 10px; background: white; color: #104d31; padding: 15px 20px; border-radius: 8px; font-weight: bold; margin-top: 18px; }
        .company-icon { opacity: .8; }
        .contact-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 42px; }
        .contact-grid > div { display: flex; flex-direction: column; align-items: center; gap: 12px; background: #f5f9f6; border-radius: 14px; padding: 28px 15px; color: #176c3b; }
        .contact-grid strong { color: #17472d; }
        .contact-grid span { color: #718077; font-size: 13px; }
        .footer { background: #092d1c; color: white; padding: 35px 8%; text-align: center; }
        .footer-brand { display: flex; justify-content: center; align-items: center; gap: 10px; }
        .footer p { color: #c3d8ca; font-size: 13px; }
        .footer > span { color: #a9c2b1; font-size: 11px; }
        @media (max-width: 900px) {
          .desktop-nav, .header > .login-button { display: none; }
          .mobile-toggle { display: block; background: white; border: 1px solid #dce7df; border-radius: 8px; padding: 9px; color: #104d31; }
          .mobile-nav { display: flex; flex-direction: column; gap: 18px; padding: 22px 7%; background: white; border-bottom: 1px solid #e5eee8; }
          .mobile-nav a { color: #17472d; font-weight: bold; }
          .hero { grid-template-columns: 1fr; padding: 65px 7%; }
          .service-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .topbar { padding: 10px 5%; font-size: 10px; }
          .topbar span { display: none; }
          .header { height: 72px; padding: 0 5%; }
          .brand strong { font-size: 19px; }
          .brand small { font-size: 8px; }
          .hero { padding: 50px 6%; gap: 38px; }
          .hero-content > p { font-size: 16px; }
          .hero-visual { padding: 28px; min-height: auto; }
          .hero-visual h2 { font-size: 27px; }
          .section { padding: 65px 6%; }
          .service-grid, .contact-grid { grid-template-columns: 1fr; }
          .companies { padding: 55px 7%; }
          .company-icon { display: none; }
          .visual-footer { flex-wrap: wrap; }
        }
      `}</style>
    </main>
  );
}
