
"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  CalendarClock,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  Menu,
  X,
  LogOut,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Empresas", icon: Building2 },
  { name: "Usuários", icon: Users },
  { name: "Documentos", icon: FileText },
  { name: "Vencimentos", icon: CalendarClock },
  { name: "Relatórios", icon: ChartNoAxesCombined },
  { name: "Configurações", icon: Settings },
];

const companies = [
  { name: "Empresa Exemplo Ltda.", cnpj: "00.000.000/0001-00", users: 3, status: "Ativa" },
  { name: "Indústria Modelo S.A.", cnpj: "11.111.111/0001-11", users: 5, status: "Ativa" },
  { name: "Comércio Demonstração ME", cnpj: "22.222.222/0001-22", users: 2, status: "Pendente" },
];

export default function AdminPage() {
  const [active, setActive] = useState("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  const sectionDescriptions: Record<string, string> = {
    Empresas: "Cadastre empresas e gerencie os dados de cada cliente.",
    Usuários: "Crie acessos e vincule cada usuário à sua respectiva empresa.",
    Documentos: "Organize, consulte e compartilhe documentos por empresa.",
    Vencimentos: "Acompanhe documentos próximos do vencimento.",
    Relatórios: "Consulte indicadores e relatórios de gestão.",
    Configurações: "Gerencie as preferências gerais do sistema.",
  };

  function selectSection(name: string) {
    setActive(name);
    setMobileMenu(false);
  }

  return (
    <>
      <div className="admin-layout">
        {mobileMenu && (
          <button
            className="mobile-overlay"
            aria-label="Fechar menu"
            onClick={() => setMobileMenu(false)}
          />
        )}

        <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
          <div className="brand">
            <div className="brand-symbol">ES</div>
            <div>
              <strong>ESPAÇO</strong>
              <span>SEGURANÇA DO TRABALHO</span>
            </div>
            <button className="close-menu" onClick={() => setMobileMenu(false)}>
              <X size={21} />
            </button>
          </div>

          <div className="admin-label">
            <ShieldCheck size={15} />
            PAINEL ADMINISTRATIVO
          </div>

          <nav className="side-nav">
            <span className="nav-caption">MENU PRINCIPAL</span>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => selectSection(item.name)}
                  className={`nav-item ${active === item.name ? "active" : ""}`}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                  {active === item.name && <span className="active-mark" />}
                </button>
              );
            })}
          </nav>

          <div className="sidebar-bottom">
            <div className="help-card">
              <div className="help-icon"><ShieldCheck size={20} /></div>
              <strong>Área administrativa</strong>
              <p>Gerencie empresas, usuários e documentos em um só lugar.</p>
            </div>
            <a className="back-site" href="/">
              <ArrowUpRight size={17} />
              Voltar ao site
            </a>
          </div>
        </aside>

        <main className="main-area">
          <header className="topbar">
            <div className="topbar-left">
              <button className="mobile-menu-button" onClick={() => setMobileMenu(true)}>
                <Menu size={22} />
              </button>
              <div>
                <div className="breadcrumb">ESPAÇO <ChevronRight size={13} /> Administração</div>
                <h1>{active}</h1>
              </div>
            </div>

            <div className="topbar-actions">
              <div className="search-box">
                <Search size={17} />
                <input placeholder="Buscar..." />
                <span>⌘ K</span>
              </div>
              <button className="notification-button" aria-label="Notificações">
                <Bell size={19} />
                <i />
              </button>
              <div className="profile">
                <div className="avatar">AD</div>
                <div className="profile-info">
                  <strong>Administrador</strong>
                  <span>Acesso administrativo</span>
                </div>
              </div>
            </div>
          </header>

          <div className="page-content">
            {active === "Dashboard" ? (
              <>
                <div className="welcome-row">
                  <div>
                    <h2>Visão geral</h2>
                    <p>Acompanhe os principais indicadores do sistema.</p>
                  </div>
                  <span className="date-label"><Clock3 size={15} /> Painel de demonstração</span>
                </div>

                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-top">
                      <span>Empresas cadastradas</span>
                      <div className="stat-icon green"><Building2 size={20} /></div>
                    </div>
                    <strong>12</strong>
                    <small><span className="positive">●</span> Total de empresas</small>
                  </div>
                  <div className="stat-card">
                    <div className="stat-top">
                      <span>Usuários</span>
                      <div className="stat-icon blue"><Users size={20} /></div>
                    </div>
                    <strong>28</strong>
                    <small>Usuários cadastrados</small>
                  </div>
                  <div className="stat-card">
                    <div className="stat-top">
                      <span>Documentos</span>
                      <div className="stat-icon purple"><FileText size={20} /></div>
                    </div>
                    <strong>156</strong>
                    <small>Documentos registrados</small>
                  </div>
                  <div className="stat-card">
                    <div className="stat-top">
                      <span>Próximos vencimentos</span>
                      <div className="stat-icon orange"><CalendarClock size={20} /></div>
                    </div>
                    <strong>08</strong>
                    <small className="warning-text">Precisam de atenção</small>
                  </div>
                </div>

                <div className="content-grid">
                  <section className="panel companies-panel">
                    <div className="panel-heading">
                      <div>
                        <h3>Empresas recentes</h3>
                        <p>Exemplos de empresas cadastradas</p>
                      </div>
                      <button className="text-button" onClick={() => selectSection("Empresas")}>
                        Ver empresas <ChevronRight size={16} />
                      </button>
                    </div>

                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>EMPRESA</th>
                            <th>CNPJ</th>
                            <th>USUÁRIOS</th>
                            <th>STATUS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {companies.map((company) => (
                            <tr key={company.name}>
                              <td><div className="company-name"><div className="company-icon"><Building2 size={17} /></div>{company.name}</div></td>
                              <td>{company.cnpj}</td>
                              <td>{company.users}</td>
                              <td>
                                <span className={`status ${company.status === "Ativa" ? "status-active" : "status-pending"}`}>
                                  {company.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <section className="panel alerts-panel">
                    <div className="panel-heading">
                      <div>
                        <h3>Atenção</h3>
                        <p>Resumo de pendências</p>
                      </div>
                      <div className="alert-heading-icon"><AlertTriangle size={18} /></div>
                    </div>
                    <div className="alert-item">
                      <div className="alert-symbol orange-bg"><CalendarClock size={18} /></div>
                      <div><strong>Vencimentos próximos</strong><span>8 documentos precisam ser verificados.</span></div>
                    </div>
                    <div className="alert-item">
                      <div className="alert-symbol green-bg"><CheckCircle2 size={18} /></div>
                      <div><strong>Sistema organizado</strong><span>Este painel está em modo de demonstração.</span></div>
                    </div>
                    <button className="outline-button" onClick={() => selectSection("Vencimentos")}>
                      Consultar vencimentos <ChevronRight size={16} />
                    </button>
                  </section>
                </div>

                <section className="quick-actions">
                  <div>
                    <h3>Acesso rápido</h3>
                    <p>Escolha uma área para começar.</p>
                  </div>
                  <div className="quick-grid">
                    <button onClick={() => selectSection("Empresas")}><Building2 size={20} /><span>Empresas</span><ChevronRight size={16} /></button>
                    <button onClick={() => selectSection("Usuários")}><Users size={20} /><span>Usuários</span><ChevronRight size={16} /></button>
                    <button onClick={() => selectSection("Documentos")}><FolderOpen size={20} /><span>Documentos</span><ChevronRight size={16} /></button>
                    <button onClick={() => selectSection("Relatórios")}><ChartNoAxesCombined size={20} /><span>Relatórios</span><ChevronRight size={16} /></button>
                  </div>
                </section>
              </>
            ) : (
              <section className="section-page panel">
                <div className="section-icon">
                  {(() => {
                    const selected = menuItems.find((item) => item.name === active);
                    const Icon = selected?.icon || FolderOpen;
                    return <Icon size={28} />;
                  })()}
                </div>
                <h2>{active}</h2>
                <p>{sectionDescriptions[active]}</p>
                <div className="coming-soon">
                  <Clock3 size={20} />
                  <div>
                    <strong>Área preparada para implementação</strong>
                    <span>Esta seção será conectada ao banco de dados e às funções administrativas na próxima etapa.</span>
                  </div>
                </div>
                {active === "Empresas" && (
                  <div className="demo-list">
                    <h3>Empresas de demonstração</h3>
                    {companies.map((company) => (
                      <div className="demo-row" key={company.name}>
                        <div className="company-icon"><Building2 size={18} /></div>
                        <div className="demo-company"><strong>{company.name}</strong><span>{company.cnpj}</span></div>
                        <span className={`status ${company.status === "Ativa" ? "status-active" : "status-pending"}`}>{company.status}</span>
                      </div>
                    ))}
                  </div>
                )}
                <button className="back-dashboard" onClick={() => selectSection("Dashboard")}>
                  Voltar ao Dashboard
                </button>
              </section>
            )}

            <footer className="footer">
              <span>© 2026 ESPAÇO Segurança do Trabalho</span>
              <span>Painel administrativo · Versão de demonstração</span>
            </footer>
          </div>
        </main>
      </div>

      <style jsx global>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #f5f7f6; color: #24332b; font-family: Arial, Helvetica, sans-serif; }
        button, input { font: inherit; }
        button { cursor: pointer; }
        .admin-layout { min-height: 100vh; display: flex; }
        .sidebar { width: 258px; background: #103d29; color: white; display: flex; flex-direction: column; padding: 25px 17px 18px; flex-shrink: 0; }
        .brand { display: flex; align-items: center; gap: 11px; padding: 0 8px 27px; border-bottom: 1px solid #ffffff20; }
        .brand-symbol { width: 43px; height: 43px; border-radius: 12px; background: #fff; color: #145c37; display: grid; place-items: center; font-size: 17px; font-weight: 900; }
        .brand strong { display: block; font-size: 19px; letter-spacing: 1.5px; }
        .brand span { display: block; font-size: 8px; letter-spacing: 1px; margin-top: 4px; color: #c5ddce; }
        .admin-label { display: flex; align-items: center; gap: 8px; color: #a9d9b9; font-size: 10px; font-weight: 700; letter-spacing: 1px; padding: 25px 9px 17px; }
        .nav-caption { color: #8eaf9b; font-size: 9px; letter-spacing: 1.2px; padding: 0 10px 10px; }
        .side-nav { display: flex; flex-direction: column; gap: 5px; }
        .nav-item { width: 100%; display: flex; align-items: center; gap: 13px; color: #d0e0d5; border: 0; background: transparent; padding: 12px 11px; border-radius: 8px; text-align: left; font-size: 13px; position: relative; }
        .nav-item:hover { background: #ffffff12; color: white; }
        .nav-item.active { background: #247448; color: white; font-weight: 700; }
        .active-mark { position: absolute; right: 0; width: 3px; height: 22px; border-radius: 4px 0 0 4px; background: #a8e3b9; }
        .sidebar-bottom { margin-top: auto; }
        .help-card { background: #ffffff10; border: 1px solid #ffffff17; padding: 15px; border-radius: 10px; margin: 20px 2px; }
        .help-icon { color: #a8e3b9; margin-bottom: 9px; }
        .help-card strong { font-size: 12px; }
        .help-card p { color: #c0d5c8; font-size: 11px; line-height: 1.6; margin: 7px 0 0; }
        .back-site { display: flex; align-items: center; gap: 9px; color: #d2e4d8; font-size: 12px; text-decoration: none; padding: 13px 10px; border-top: 1px solid #ffffff20; }
        .main-area { flex: 1; min-width: 0; }
        .topbar { height: 83px; background: white; border-bottom: 1px solid #e8eeea; display: flex; align-items: center; justify-content: space-between; padding: 0 35px; }
        .topbar-left, .topbar-actions { display: flex; align-items: center; gap: 18px; }
        .breadcrumb { color: #87948c; font-size: 10px; display: flex; align-items: center; gap: 5px; margin-bottom: 6px; }
        .topbar h1 { margin: 0; font-size: 20px; color: #20392b; }
        .topbar-actions { gap: 19px; }
        .search-box { display: flex; align-items: center; gap: 9px; border: 1px solid #e5ebe7; border-radius: 8px; padding: 9px 11px; color: #849188; width: 210px; }
        .search-box input { border: 0; outline: 0; width: 100%; min-width: 0; font-size: 11px; }
        .search-box span { font-size: 9px; white-space: nowrap; background: #f2f5f3; padding: 3px 5px; border-radius: 4px; }
        .notification-button { position: relative; border: 0; background: transparent; color: #617269; padding: 7px; }
        .notification-button i { position: absolute; width: 7px; height: 7px; background: #e69a43; border: 1px solid white; border-radius: 50%; top: 5px; right: 5px; }
        .profile { display: flex; align-items: center; gap: 9px; border-left: 1px solid #e8eeea; padding-left: 18px; }
        .avatar { width: 36px; height: 36px; background: #e3f1e7; color: #17643a; border-radius: 50%; display: grid; place-items: center; font-size: 11px; font-weight: 800; }
        .profile-info strong, .profile-info span { display: block; }
        .profile-info strong { font-size: 11px; }
        .profile-info span { color: #8a978f; font-size: 9px; margin-top: 4px; }
        .page-content { padding: 30px 35px; max-width: 1500px; margin: auto; }
        .welcome-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 22px; }
        .welcome-row h2 { font-size: 18px; margin: 0 0 6px; }
        .welcome-row p, .panel-heading p, .quick-actions p { margin: 0; color: #87948c; font-size: 11px; }
        .date-label { display: flex; align-items: center; gap: 7px; color: #6e7e74; background: white; border: 1px solid #e6ece8; padding: 9px 12px; border-radius: 7px; font-size: 10px; }
        .stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 15px; margin-bottom: 20px; }
        .stat-card, .panel, .quick-actions { background: white; border: 1px solid #e8eeea; border-radius: 10px; }
        .stat-card { padding: 17px; }
        .stat-top { display: flex; justify-content: space-between; align-items: center; color: #748279; font-size: 11px; gap: 6px; }
        .stat-icon { width: 37px; height: 37px; display: grid; place-items: center; border-radius: 9px; }
        .stat-icon.green { background: #e8f5ec; color: #23834a; }
        .stat-icon.blue { background: #eaf2fa; color: #3979b5; }
        .stat-icon.purple { background: #f1edfa; color: #8265b6; }
        .stat-icon.orange { background: #fff2e4; color: #d28a34; }
        .stat-card > strong { display: block; font-size: 28px; margin: 13px 0 8px; color: #20392b; }
        .stat-card small { color: #8b9890; font-size: 10px; }
        .positive { color: #269451; }
        .warning-text { color: #c98736 !important; }
        .content-grid { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(270px, 1fr); gap: 17px; }
        .panel { padding: 19px; min-width: 0; }
        .panel-heading { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
        .panel-heading h3, .quick-actions h3 { margin: 0 0 6px; font-size: 13px; }
        .text-button { border: 0; background: transparent; color: #267447; font-size: 10px; display: flex; align-items: center; gap: 4px; }
        .table-wrap { overflow-x: auto; }
        table { border-collapse: collapse; width: 100%; min-width: 480px; text-align: left; }
        th { color: #93a097; font-size: 9px; letter-spacing: .5px; font-weight: 700; padding: 11px 8px; border-bottom: 1px solid #edf1ee; }
        td { color: #64736a; font-size: 10px; padding: 13px 8px; border-bottom: 1px solid #f0f3f1; white-space: nowrap; }
        tr:last-child td { border-bottom: 0; }
        .company-name { display: flex; align-items: center; gap: 8px; color: #35483c; font-weight: 700; }
        .company-icon { width: 30px; height: 30px; border-radius: 7px; background: #edf5ef; color: #287448; display: grid; place-items: center; flex-shrink: 0; }
        .status { display: inline-block; padding: 5px 8px; border-radius: 20px; font-size: 9px; font-weight: 700; }
        .status-active { background: #e8f5ec; color: #27804a; }
        .status-pending { background: #fff3e3; color: #b77a2e; }
        .alert-heading-icon { color: #d3913e; background: #fff4e6; border-radius: 7px; padding: 8px; }
        .alert-item { display: flex; align-items: flex-start; gap: 11px; padding: 13px 0; border-bottom: 1px solid #edf1ee; }
        .alert-symbol { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 8px; flex-shrink: 0; }
        .orange-bg { background: #fff2e3; color: #cf8b37; }
        .green-bg { background: #e9f5ec; color: #2a874d; }
        .alert-item strong, .alert-item span { display: block; }
        .alert-item strong { font-size: 11px; margin: 2px 0 5px; }
        .alert-item span { color: #8b9890; font-size: 10px; line-height: 1.5; }
        .outline-button { width: 100%; border: 1px solid #dce8df; background: white; color: #287448; border-radius: 7px; padding: 10px; display: flex; align-items: center; justify-content: center; gap: 5px; font-size: 10px; margin-top: 15px; }
        .outline-button:hover, .back-dashboard:hover { background: #f0f7f2; }
        .quick-actions { margin-top: 18px; padding: 19px; }
        .quick-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 16px; }
        .quick-grid button { display: flex; align-items: center; gap: 9px; padding: 12px; background: #fbfcfb; border: 1px solid #e9efeb; border-radius: 8px; color: #32744a; text-align: left; }
        .quick-grid button span { flex: 1; color: #43564a; font-size: 10px; font-weight: 700; }
        .quick-grid button:hover { border-color: #a9cbb5; background: #f5faf6; }
        .footer { display: flex; justify-content: space-between; color: #9aa59e; font-size: 9px; padding: 24px 2px 5px; }
        .section-page { max-width: 900px; margin: 10px auto; padding: 30px; }
        .section-icon { width: 52px; height: 52px; display: grid; place-items: center; border-radius: 12px; color: #267447; background: #eaf5ed; margin-bottom: 17px; }
        .section-page h2 { font-size: 21px; margin: 0 0 8px; }
        .section-page > p { color: #829087; font-size: 12px; margin: 0; }
        .coming-soon { display: flex; align-items: flex-start; gap: 12px; background: #f5f8f6; border: 1px solid #e8efea; padding: 17px; border-radius: 9px; margin-top: 25px; color: #34764c; }
        .coming-soon strong, .coming-soon span { display: block; }
        .coming-soon strong { color: #354b3c; font-size: 12px; margin-bottom: 6px; }
        .coming-soon span { color: #829087; font-size: 11px; line-height: 1.5; }
        .demo-list { margin-top: 25px; }
        .demo-list h3 { font-size: 13px; }
        .demo-row { display: flex; align-items: center; gap: 10px; padding: 12px 0; border-bottom: 1px solid #edf1ee; }
        .demo-company { flex: 1; }
        .demo-company strong, .demo-company span { display: block; }
        .demo-company strong { font-size: 11px; }
        .demo-company span { font-size: 10px; color: #8b9890; margin-top: 4px; }
        .back-dashboard { margin-top: 23px; border: 1px solid #dce8df; background: white; color: #287448; border-radius: 7px; padding: 10px 15px; font-size: 11px; }
        .mobile-menu-button, .close-menu, .mobile-overlay { display: none; }
        @media (max-width: 1050px) {
          .sidebar { width: 225px; }
          .topbar { padding: 0 22px; }
          .page-content { padding: 25px 22px; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .content-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 700px) {
          .sidebar { position: fixed; z-index: 30; inset: 0 auto 0 0; width: 270px; transform: translateX(-100%); transition: transform .2s ease; }
          .sidebar.sidebar-open { transform: translateX(0); }
          .mobile-overlay { display: block; position: fixed; inset: 0; z-index: 20; background: #10271c88; border: 0; }
          .close-menu { display: block; margin-left: auto; border: 0; background: transparent; color: white; }
          .mobile-menu-button { display: block; border: 0; background: transparent; color: #315b40; padding: 5px; }
          .topbar { height: 72px; padding: 0 14px; }
          .topbar-left { gap: 9px; }
          .topbar-actions { gap: 8px; }
          .search-box { display: none; }
          .profile { padding-left: 9px; }
          .profile-info { display: none; }
          .page-content { padding: 22px 14px; }
          .welcome-row { align-items: flex-start; gap: 10px; flex-direction: column; }
          .stats-grid { gap: 10px; }
          .stat-card { padding: 13px; }
          .stat-top { font-size: 10px; }
          .stat-card > strong { font-size: 24px; }
          .quick-grid { grid-template-columns: repeat(2, 1fr); }
          .footer { flex-direction: column; gap: 7px; }
          .section-page { padding: 20px; }
        }
      `}</style>
    </>
  );
}
