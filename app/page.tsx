<!DOCTYPE html>
<html lang="pt-BR" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Espaço Segurança do Trabalho | Cursos NRs e Serviços de SST</title>
    
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Google Fonts: Inter & Montserrat -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet">
    
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            dark: '#063918',
                            darker: '#04240F',
                            primary: '#009B3A',
                            hover: '#007A2E',
                            soft: '#E8F5EC',
                            bg: '#F4F7F5',
                            text: '#111F16',
                            muted: '#4B5E52'
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Montserrat', 'sans-serif']
                    }
                }
            }
        }
    </script>

    <style>
        /* Detalhe visual sutil de segurança em verde */
        .safety-stripe {
            background: repeating-linear-gradient(
                -45deg,
                #009B3A,
                #009B3A 14px,
                #063918 14px,
                #063918 28px
            );
        }

        /* Animação suave */
        .fade-in {
            animation: fadeIn 0.25s ease-out forwards;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Accordion FAQ */
        .faq-content {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.35s ease, padding 0.35s ease;
        }
        .faq-item.active .faq-content {
            max-height: 300px;
        }
        .faq-item.active .faq-icon {
            transform: rotate(180deg);
        }
    </style>
</head>
<body class="bg-brand-bg text-brand-text font-sans antialiased selection:bg-brand-primary selection:text-white">

    <!-- 1. HEADER / NAVBAR FIXA -->
    <header class="fixed top-0 left-0 right-0 z-50 bg-brand-darker/95 backdrop-blur-md border-b border-white/10 shadow-lg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
                <!-- Logo em container branco limpo -->
                <a href="#inicio" class="flex items-center gap-3 group">
                    <div class="bg-white rounded-xl px-2.5 py-1.5 shadow-md flex items-center justify-center group-hover:scale-105 transition-transform">
                        <img src="WhatsApp Image 2026-12-22 at 12.07.01_2.jpeg" 
                             alt="Logo Espaço Segurança do Trabalho" 
                             onerror="this.src='https://placehold.co/180x56/FFFFFF/009B3A?text=ESPACO+SEGURANCA'"
                             class="h-11 w-auto object-contain">
                    </div>
                </a>

                <!-- Menu Desktop -->
                <nav class="hidden lg:flex items-center gap-7 text-sm font-medium text-emerald-50/90">
                    <a href="#inicio" class="hover:text-brand-primary transition-colors">Início</a>
                    <a href="#esocial" class="hover:text-brand-primary transition-colors">eSocial SST</a>
                    <a href="#servicos" class="hover:text-brand-primary transition-colors">Serviços & Laudos</a>
                    <a href="#cursos" class="hover:text-brand-primary transition-colors">Cursos NR</a>
                    <a href="#faq" class="hover:text-brand-primary transition-colors">Dúvidas</a>
                    <a href="#contato" class="hover:text-brand-primary transition-colors">Contato</a>
                </nav>

                <!-- Botão CTA & Menu Mobile -->
                <div class="flex items-center gap-2 sm:gap-3">
                    <button onclick="openPortalModal('cliente')"
                            class="hidden sm:inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm px-3.5 py-2.5 rounded-xl transition-all">
                        <i data-lucide="user-circle" class="w-4 h-4 text-emerald-400"></i>
                        Área do Cliente
                    </button>
                    <button onclick="openPortalModal('admin')"
                            class="hidden md:inline-flex items-center gap-1.5 bg-brand-darker hover:bg-brand-primary/30 text-emerald-200 border border-brand-primary/40 font-semibold text-xs sm:text-sm px-3.5 py-2.5 rounded-xl transition-all"
                            title="Acesso Administrador">
                        <i data-lucide="shield" class="w-4 h-4 text-emerald-400"></i>
                        Admin
                    </button>
                    <a href="#contato"
                       class="hidden sm:inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-hover text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-lg shadow-brand-primary/25 transition-all hover:-translate-y-0.5">
                        <i data-lucide="file-text" class="w-4 h-4"></i>
                        Orçamento
                    </a>
                    
                    <button id="mobile-menu-btn" aria-label="Abrir menu" class="lg:hidden p-2.5 rounded-xl bg-brand-dark text-white hover:bg-brand-primary transition-colors">
                        <i data-lucide="menu" class="w-6 h-6"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- Menu Mobile Dropdown -->
        <div id="mobile-menu" class="hidden lg:hidden bg-brand-dark border-t border-white/10 px-4 pt-2 pb-6 space-y-2 shadow-2xl">
            <a href="#inicio" class="mobile-link block px-4 py-3 rounded-lg text-white hover:bg-brand-darker hover:text-brand-primary font-medium">Início</a>
            <a href="#esocial" class="mobile-link block px-4 py-3 rounded-lg text-white hover:bg-brand-darker hover:text-brand-primary font-medium">eSocial SST</a>
            <a href="#servicos" class="mobile-link block px-4 py-3 rounded-lg text-white hover:bg-brand-darker hover:text-brand-primary font-medium">Serviços & Laudos</a>
            <a href="#cursos" class="mobile-link block px-4 py-3 rounded-lg text-white hover:bg-brand-darker hover:text-brand-primary font-medium">Cursos NR</a>
            <a href="#faq" class="mobile-link block px-4 py-3 rounded-lg text-white hover:bg-brand-darker hover:text-brand-primary font-medium">Dúvidas</a>
            <a href="#contato" class="mobile-link block px-4 py-3 rounded-lg text-white hover:bg-brand-darker hover:text-brand-primary font-medium">Contato</a>
            <div class="grid grid-cols-2 gap-2 pt-2">
                <button onclick="openPortalModal('cliente'); document.getElementById('mobile-menu').classList.add('hidden');"
                        class="flex items-center justify-center gap-1.5 bg-white/10 border border-white/20 text-white font-semibold px-3 py-3 rounded-xl text-sm">
                    <i data-lucide="user-circle" class="w-4 h-4 text-emerald-400"></i>
                    Cliente
                </button>
                <button onclick="openPortalModal('admin'); document.getElementById('mobile-menu').classList.add('hidden');"
                        class="flex items-center justify-center gap-1.5 bg-brand-darker border border-brand-primary/40 text-emerald-200 font-semibold px-3 py-3 rounded-xl text-sm">
                    <i data-lucide="shield" class="w-4 h-4 text-emerald-400"></i>
                    Admin
                </button>
            </div>
            <a href="#contato" class="mobile-link mt-2 flex items-center justify-center gap-2 bg-brand-primary text-white font-bold px-4 py-3 rounded-xl">
                <i data-lucide="file-text" class="w-5 h-5"></i>
                Solicitar Orçamento
            </a>
        </div>
    </header>

    <!-- 2. HERO SECTION (FOCO PRINCIPAL: LOGO + eSOCIAL SST) -->
    <section id="inicio" class="relative pt-28 pb-20 lg:pt-36 lg:pb-24 bg-brand-dark overflow-hidden">
        <!-- Textura sutil de fundo -->
        <div class="absolute inset-0 opacity-15" style="background-image: radial-gradient(#009B3A 1.2px, transparent 1.2px); background-size: 28px 28px;"></div>
        <div class="absolute top-0 right-0 -mr-40 -mt-40 w-[520px] h-[520px] rounded-full bg-brand-primary/20 blur-3xl pointer-events-none"></div>
        <div class="absolute bottom-0 left-0 -ml-40 -mb-40 w-[450px] h-[450px] rounded-full bg-emerald-400/10 blur-3xl pointer-events-none"></div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <!-- Coluna Texto: Foco total no eSocial -->
                <div class="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
                    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-darker border border-brand-primary/50 text-emerald-100 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Especialistas em SST no eSocial • Maceió e Região
                    </div>

                    <h1 class="font-display font-black text-3xl sm:text-5xl lg:text-[48px] text-white leading-[1.12] tracking-tight mb-6">
                        Gestão Completa de SST no <span class="text-emerald-400">eSocial</span> sem Multas e sem Burocracia
                    </h1>

                    <p class="text-emerald-50/85 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
                        Cuidamos do envio correto e dentro do prazo de todos os eventos obrigatórios da sua empresa: <strong>S-2210 (CAT)</strong>, <strong>S-2220 (Monitoramento da Saúde / ASO)</strong> e <strong>S-2240 (Condições Ambientais / Agentes Nocivos)</strong>.
                    </p>

                    <!-- Badges / Cards rápidos dos eventos -->
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 max-w-2xl mx-auto lg:mx-0">
                        <div class="bg-brand-darker/90 border border-white/10 rounded-xl p-3 text-center lg:text-left">
                            <div class="text-emerald-400 font-display font-black text-sm">S-2210</div>
                            <div class="text-emerald-100/80 text-xs mt-0.5">Comunicação CAT</div>
                        </div>
                        <div class="bg-brand-darker/90 border border-white/10 rounded-xl p-3 text-center lg:text-left">
                            <div class="text-emerald-400 font-display font-black text-sm">S-2220</div>
                            <div class="text-emerald-100/80 text-xs mt-0.5">Saúde / ASO</div>
                        </div>
                        <div class="bg-brand-darker/90 border border-white/10 rounded-xl p-3 text-center lg:text-left">
                            <div class="text-emerald-400 font-display font-black text-sm">S-2240</div>
                            <div class="text-emerald-100/80 text-xs mt-0.5">Riscos / Nocivos</div>
                        </div>
                        <div class="bg-brand-darker/90 border border-white/10 rounded-xl p-3 text-center lg:text-left">
                            <div class="text-emerald-400 font-display font-black text-sm">Laudos</div>
                            <div class="text-emerald-100/80 text-xs mt-0.5">PGR / PCMSO / LTCAT</div>
                        </div>
                    </div>

                    <!-- Botões CTA -->
                    <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                        <button onclick="goToEsocialForm()" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-hover text-white font-extrabold px-8 py-4 rounded-xl shadow-xl shadow-brand-primary/30 transition-all hover:-translate-y-0.5 text-base">
                            Regularizar meu eSocial Agora
                            <i data-lucide="arrow-right" class="w-5 h-5"></i>
                        </button>
                        <a href="https://wa.me/5582999999999?text=Olá!%20Gostaria%20de%20falar%20com%20um%20especialista%20em%20eSocial%20SST%20da%20Espaço%20Segurança%20do%20Trabalho." target="_blank" rel="noopener"
                           class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold px-8 py-4 rounded-xl transition-all text-base">
                            <i data-lucide="message-circle" class="w-5 h-5 text-emerald-400"></i>
                            Falar com Especialista
                        </a>
                    </div>
                </div>

                <!-- Coluna Visual: Destaque principal da LOGO -->
                <div class="lg:col-span-5 order-1 lg:order-2 flex justify-center">
                    <div class="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border-4 border-brand-primary/30 text-center relative overflow-hidden">
                        <div class="absolute top-0 left-0 right-0 h-2 bg-brand-primary"></div>
                        <img src="WhatsApp Image 2026-12-22 at 12.07.01_2.jpeg" 
                             alt="Logotipo Espaço Segurança do Trabalho"
                             onerror="this.src='https://placehold.co/420x280/FFFFFF/009B3A?text=ESPACO+SEGURANCA+DO+TRABALHO'"
                             class="w-full max-h-64 object-contain mx-auto mb-6">
                        <div class="pt-5 border-t border-emerald-900/10 flex flex-col items-center gap-2">
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft text-brand-primary font-bold text-xs uppercase tracking-wider">
                                <i data-lucide="shield-check" class="w-4 h-4"></i>
                                100% Conformidade MTE & eSocial
                            </span>
                            <p class="text-brand-muted text-xs sm:text-sm font-medium">
                                Protegendo vidas, evitando multas e mantendo sua empresa regularizada.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Faixa de transição verde -->
    <div class="h-2.5 w-full safety-stripe"></div>

    <!-- 2.5 SEÇÃO DEDICADA: COMO FUNCIONA A INTEGRAÇÃO COM O eSOCIAL (3 PASSOS) -->
    <section id="esocial" class="py-20 lg:py-24 bg-white border-b border-emerald-900/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-14">
                <span class="inline-block px-3.5 py-1 rounded-full bg-brand-soft text-brand-primary font-bold text-xs uppercase tracking-widest mb-3">
                    Passo a Passo Simples
                </span>
                <h2 class="font-display font-black text-3xl sm:text-4xl text-brand-text mb-4">
                    Como funciona nossa <span class="text-brand-primary">Gestão do eSocial SST</span>
                </h2>
                <p class="text-brand-muted text-base sm:text-lg">
                    Assumimos todo o processo técnico para que sua contabilidade e seu RH não tenham dor de cabeça.
                </p>
            </div>

            <div class="grid md:grid-cols-3 gap-7">
                <!-- Passo 1 -->
                <div class="relative bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 hover:border-brand-primary hover:shadow-lg transition-all">
                    <div class="flex items-center justify-between mb-5">
                        <div class="w-12 h-12 rounded-xl bg-brand-primary text-white flex items-center justify-center font-display font-black text-lg shadow-md">
                            1
                        </div>
                        <i data-lucide="clipboard-list" class="w-7 h-7 text-brand-primary/70"></i>
                    </div>
                    <h3 class="font-display font-bold text-xl text-brand-text mb-2">Levantamento Técnico</h3>
                    <p class="text-brand-muted text-sm leading-relaxed">
                        Realizamos a visita técnica e elaboramos ou atualizamos toda a base legal exigida: <strong>PGR</strong>, <strong>PCMSO</strong> e <strong>LTCAT</strong> com rigor técnico.
                    </p>
                </div>

                <!-- Passo 2 -->
                <div class="relative bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 hover:border-brand-primary hover:shadow-lg transition-all">
                    <div class="flex items-center justify-between mb-5">
                        <div class="w-12 h-12 rounded-xl bg-brand-primary text-white flex items-center justify-center font-display font-black text-lg shadow-md">
                            2
                        </div>
                        <i data-lucide="check-square" class="w-7 h-7 text-brand-primary/70"></i>
                    </div>
                    <h3 class="font-display font-bold text-xl text-brand-text mb-2">Validação de Dados</h3>
                    <p class="text-brand-muted text-sm leading-relaxed">
                        Conferimos cargos, funções, agentes nocivos, exames ocupacionais (ASO) e alinhamos tudo com o seu departamento pessoal e contabilidade.
                    </p>
                </div>

                <!-- Passo 3 -->
                <div class="relative bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 hover:border-brand-primary hover:shadow-lg transition-all">
                    <div class="flex items-center justify-between mb-5">
                        <div class="w-12 h-12 rounded-xl bg-brand-primary text-white flex items-center justify-center font-display font-black text-lg shadow-md">
                            3
                        </div>
                        <i data-lucide="send" class="w-7 h-7 text-brand-primary/70"></i>
                    </div>
                    <h3 class="font-display font-bold text-xl text-brand-text mb-2">Transmissão Mensal</h3>
                    <p class="text-brand-muted text-sm leading-relaxed">
                        Enviamos diretamente para o ambiente do eSocial os eventos <strong>S-2210</strong>, <strong>S-2220</strong> e <strong>S-2240</strong>, gerando recibos e mantendo o PPP eletrônico em dia.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- 3. SEÇÃO DE CURSOS NR E LAUDOS (COM FILTROS INTERATIVOS) -->
    <section id="cursos" class="py-20 lg:py-24 bg-brand-bg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-12">
                <span class="inline-block px-3.5 py-1 rounded-full bg-brand-soft text-brand-primary font-bold text-xs uppercase tracking-widest mb-3">
                    Catálogo Completo
                </span>
                <h2 class="font-display font-black text-3xl sm:text-4xl text-brand-text mb-4">
                    Soluções em <span class="text-brand-primary">eSocial, Laudos e Cursos NR</span>
                </h2>
                <p class="text-brand-muted text-base sm:text-lg">
                    Selecione uma categoria para filtrar nossos serviços de documentação SST, saúde ocupacional e treinamentos normativos.
                </p>
            </div>

            <!-- Filtros -->
            <div class="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12" id="course-filters">
                <button data-filter="todos" class="filter-btn active px-5 py-2.5 rounded-xl font-bold text-sm transition-all bg-brand-primary text-white shadow-md">
                    Todos
                </button>
                <button data-filter="esocial" class="filter-btn px-5 py-2.5 rounded-xl font-bold text-sm transition-all bg-white text-brand-text border border-emerald-900/15 hover:border-brand-primary">
                    eSocial & Laudos
                </button>
                <button data-filter="nr" class="filter-btn px-5 py-2.5 rounded-xl font-bold text-sm transition-all bg-white text-brand-text border border-emerald-900/15 hover:border-brand-primary">
                    Treinamentos NRs
                </button>
                <button data-filter="saude" class="filter-btn px-5 py-2.5 rounded-xl font-bold text-sm transition-all bg-white text-brand-text border border-emerald-900/15 hover:border-brand-primary">
                    Saúde Ocupacional
                </button>
            </div>

            <!-- Grid de Cursos e Serviços -->
            <div id="courses-grid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-7"></div>
        </div>
    </section>

    <!-- 5. SERVIÇOS DE SST PARA EMPRESAS -->
    <section id="servicos" class="py-20 lg:py-24 bg-white border-y border-emerald-900/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-14">
                <span class="inline-block px-3.5 py-1 rounded-full bg-brand-soft text-brand-primary font-bold text-xs uppercase tracking-widest mb-3">
                    Soluções Corporativas
                </span>
                <h2 class="font-display font-black text-3xl sm:text-4xl text-brand-text mb-4">
                    Serviços de <span class="text-brand-primary">SST para Empresas</span>
                </h2>
                <p class="text-brand-muted text-base sm:text-lg">
                    Consultoria completa em Saúde e Segurança do Trabalho para manter sua empresa protegida e em dia com a legislação.
                </p>
            </div>

            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                <!-- PGR -->
                <div class="bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 hover:border-brand-primary hover:shadow-lg transition-all group">
                    <div class="w-13 h-13 w-12 h-12 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center mb-5 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <i data-lucide="clipboard-check" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-xl text-brand-text mb-2">PGR (NR-01)</h3>
                    <p class="text-brand-muted text-sm leading-relaxed">Elaboração e atualização do Programa de Gerenciamento de Riscos com inventário completo e plano de ação.</p>
                </div>

                <!-- PCMSO -->
                <div class="bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 hover:border-brand-primary hover:shadow-lg transition-all group">
                    <div class="w-12 h-12 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center mb-5 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <i data-lucide="stethoscope" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-xl text-brand-text mb-2">PCMSO (NR-07)</h3>
                    <p class="text-brand-muted text-sm leading-relaxed">Programa de Controle Médico de Saúde Ocupacional focado na prevenção e monitoramento da saúde dos colaboradores.</p>
                </div>

                <!-- LTCAT -->
                <div class="bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 hover:border-brand-primary hover:shadow-lg transition-all group">
                    <div class="w-12 h-12 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center mb-5 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <i data-lucide="file-badge" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-xl text-brand-text mb-2">LTCAT</h3>
                    <p class="text-brand-muted text-sm leading-relaxed">Laudo Técnico das Condições Ambientais do Trabalho para comprovação previdenciária e emissão de PPP.</p>
                </div>

                <!-- Laudos Técnicos -->
                <div class="bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 hover:border-brand-primary hover:shadow-lg transition-all group">
                    <div class="w-12 h-12 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center mb-5 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <i data-lucide="hard-hat" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-xl text-brand-text mb-2">Laudos Técnicos</h3>
                    <p class="text-brand-muted text-sm leading-relaxed">Laudos de Insalubridade (NR-15), Periculosidade (NR-16), AET (Ergonomia) e adequação de máquinas.</p>
                </div>

                <!-- eSocial -->
                <div class="bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 hover:border-brand-primary hover:shadow-lg transition-all group">
                    <div class="w-12 h-12 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center mb-5 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <i data-lucide="database" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-xl text-brand-text mb-2">Gestão do eSocial</h3>
                    <p class="text-brand-muted text-sm leading-relaxed">Envio e acompanhamento dos eventos de SST (S-2210, S-2220 e S-2240) com segurança e pontualidade.</p>
                </div>

                <!-- In Company -->
                <div class="bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 hover:border-brand-primary hover:shadow-lg transition-all group">
                    <div class="w-12 h-12 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center mb-5 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <i data-lucide="building-2" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-xl text-brand-text mb-2">Treinamentos In Company</h3>
                    <p class="text-brand-muted text-sm leading-relaxed">Levamos nossa equipe e equipamentos até sua empresa, adaptando as aulas práticas à sua rotina operacional.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 6. POR QUE ESCOLHER A ESPAÇO SEGURANÇA DO TRABALHO? -->
    <section id="sobre" class="py-20 lg:py-24 bg-brand-dark text-white relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <span class="text-emerald-400 font-bold text-xs sm:text-sm uppercase tracking-widest">Nossos Diferenciais</span>
                <h2 class="font-display font-black text-3xl sm:text-4xl text-white mt-2 mb-4">
                    Por que escolher a <span class="text-emerald-400">Espaço Segurança do Trabalho</span>?
                </h2>
                <p class="text-emerald-100/80 text-base sm:text-lg">
                    Compromisso real com a prevenção de acidentes, agilidade no atendimento e excelência técnica.
                </p>
            </div>

            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div class="bg-brand-darker/80 border border-white/10 rounded-2xl p-7 hover:border-brand-primary transition-all">
                    <div class="w-13 h-13 w-12 h-12 rounded-xl bg-brand-primary/20 text-emerald-400 flex items-center justify-center mb-5">
                        <i data-lucide="user-check" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-lg text-white mb-2">Instrutores Certificados</h3>
                    <p class="text-emerald-100/75 text-sm leading-relaxed">Engenheiros, técnicos de segurança e bombeiros com ampla experiência prática em campo.</p>
                </div>

                <div class="bg-brand-darker/80 border border-white/10 rounded-2xl p-7 hover:border-brand-primary transition-all">
                    <div class="w-12 h-12 rounded-xl bg-brand-primary/20 text-emerald-400 flex items-center justify-center mb-5">
                        <i data-lucide="award" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-lg text-white mb-2">Validade Nacional</h3>
                    <p class="text-emerald-100/75 text-sm leading-relaxed">Certificados emitidos conforme as NRs vigentes, aceitos em auditorias e fiscalizações em todo o Brasil.</p>
                </div>

                <div class="bg-brand-darker/80 border border-white/10 rounded-2xl p-7 hover:border-brand-primary transition-all">
                    <div class="w-12 h-12 rounded-xl bg-brand-primary/20 text-emerald-400 flex items-center justify-center mb-5">
                        <i data-lucide="zap" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-lg text-white mb-2">Atendimento Rápido</h3>
                    <p class="text-emerald-100/75 text-sm leading-relaxed">Agendamento ágil de turmas, emissão rápida de certificados e suporte direto via WhatsApp.</p>
                </div>

                <div class="bg-brand-darker/80 border border-white/10 rounded-2xl p-7 hover:border-brand-primary transition-all">
                    <div class="w-12 h-12 rounded-xl bg-brand-primary/20 text-emerald-400 flex items-center justify-center mb-5">
                        <i data-lucide="wrench" class="w-6 h-6"></i>
                    </div>
                    <h3 class="font-display font-bold text-lg text-white mb-2">Aulas Práticas</h3>
                    <p class="text-emerald-100/75 text-sm leading-relaxed">Equipamentos modernos e simulações reais para fixação total dos procedimentos de segurança.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- 7. DEPOIMENTOS -->
    <section id="depoimentos" class="py-20 lg:py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-14">
                <span class="inline-block px-3.5 py-1 rounded-full bg-brand-soft text-brand-primary font-bold text-xs uppercase tracking-widest mb-3">
                    Prova Social
                </span>
                <h2 class="font-display font-black text-3xl sm:text-4xl text-brand-text mb-4">
                    O que dizem nossos <span class="text-brand-primary">clientes</span>
                </h2>
            </div>

            <div class="grid md:grid-cols-3 gap-7">
                <div class="bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 flex flex-col justify-between">
                    <div>
                        <div class="flex text-brand-primary mb-4 gap-1">
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                        </div>
                        <p class="text-brand-muted text-sm sm:text-base leading-relaxed italic mb-6">
                            "A Espaço Segurança do Trabalho realizou o treinamento de NR-35 e NR-33 para toda nossa equipe. Ótima estrutura prática e entrega rápida dos certificados."
                        </p>
                    </div>
                    <div class="flex items-center gap-3 pt-4 border-t border-emerald-900/10">
                        <div class="w-11 h-11 rounded-full bg-brand-dark text-white font-bold flex items-center justify-center">CF</div>
                        <div>
                            <div class="font-bold text-brand-text text-sm">Carlos Ferreira</div>
                            <div class="text-xs text-brand-muted">Engenheiro Civil • Obra Norte</div>
                        </div>
                    </div>
                </div>

                <div class="bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 flex flex-col justify-between">
                    <div>
                        <div class="flex text-brand-primary mb-4 gap-1">
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                        </div>
                        <p class="text-brand-muted text-sm sm:text-base leading-relaxed italic mb-6">
                            "Cuidam do nosso PGR, PCMSO e do envio dos eventos de SST ao eSocial. Atendimento muito atencioso e sempre dentro dos prazos legais."
                        </p>
                    </div>
                    <div class="flex items-center gap-3 pt-4 border-t border-emerald-900/10">
                        <div class="w-11 h-11 rounded-full bg-brand-dark text-white font-bold flex items-center justify-center">JL</div>
                        <div>
                            <div class="font-bold text-brand-text text-sm">Juliana Lima</div>
                            <div class="text-xs text-brand-muted">Gestora de RH • Indústria Alagoana</div>
                        </div>
                    </div>
                </div>

                <div class="bg-brand-bg border border-emerald-900/10 rounded-2xl p-7 flex flex-col justify-between">
                    <div>
                        <div class="flex text-brand-primary mb-4 gap-1">
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-brand-primary"></i>
                        </div>
                        <p class="text-brand-muted text-sm sm:text-base leading-relaxed italic mb-6">
                            "Fiz a reciclagem da NR-10 e o curso de NR-12. Professores muito capacitados, que trazem exemplos reais do dia a dia de manutenção."
                        </p>
                    </div>
                    <div class="flex items-center gap-3 pt-4 border-t border-emerald-900/10">
                        <div class="w-11 h-11 rounded-full bg-brand-dark text-white font-bold flex items-center justify-center">RS</div>
                        <div>
                            <div class="font-bold text-brand-text text-sm">Rafael Santos</div>
                            <div class="text-xs text-brand-muted">Eletricista Industrial</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 8. FAQ ACCORDION -->
    <section id="faq" class="py-20 lg:py-24 bg-brand-bg border-t border-emerald-900/10">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-12">
                <span class="inline-block px-3.5 py-1 rounded-full bg-brand-soft text-brand-primary font-bold text-xs uppercase tracking-widest mb-3">
                    Dúvidas Frequentes
                </span>
                <h2 class="font-display font-black text-3xl sm:text-4xl text-brand-text">
                    Perguntas <span class="text-brand-primary">Frequentes</span>
                </h2>
            </div>

            <div class="space-y-4">
                <div class="faq-item bg-white border border-emerald-900/10 rounded-2xl overflow-hidden shadow-sm">
                    <button class="faq-trigger w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-brand-text hover:bg-brand-soft/40 transition-colors">
                        <span>Quais são os prazos de envio dos eventos de SST no eSocial?</span>
                        <i data-lucide="chevron-down" class="faq-icon w-5 h-5 text-brand-primary transition-transform duration-300 shrink-0"></i>
                    </button>
                    <div class="faq-content px-6 text-brand-muted text-sm sm:text-base leading-relaxed">
                        <p class="pb-5">O <strong>S-2210 (CAT)</strong> deve ser enviado até o primeiro dia útil seguinte ao acidente (e imediatamente em caso de óbito). Já o <strong>S-2220 (ASO)</strong> e o <strong>S-2240 (Riscos Ambientais)</strong> devem ser transmitidos até o dia 15 do mês subsequente à ocorrência ou alteração.</p>
                    </div>
                </div>

                <div class="faq-item bg-white border border-emerald-900/10 rounded-2xl overflow-hidden shadow-sm">
                    <button class="faq-trigger w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-brand-text hover:bg-brand-soft/40 transition-colors">
                        <span>Minha empresa pode receber multas se não enviar os eventos do eSocial?</span>
                        <i data-lucide="chevron-down" class="faq-icon w-5 h-5 text-brand-primary transition-transform duration-300 shrink-0"></i>
                    </button>
                    <div class="faq-content px-6 text-brand-muted text-sm sm:text-base leading-relaxed">
                        <p class="pb-5">Sim. A falta de envio ou o envio incorreto do PGR, PCMSO, LTCAT e dos eventos S-2210, S-2220 e S-2240 sujeita a empresa a autuações automáticas da Receita Federal e do Ministério do Trabalho, com multas que podem variar de centenas a dezenas de milhares de reais.</p>
                    </div>
                </div>

                <div class="faq-item bg-white border border-emerald-900/10 rounded-2xl overflow-hidden shadow-sm">
                    <button class="faq-trigger w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-brand-text hover:bg-brand-soft/40 transition-colors">
                        <span>Como o eSocial substitui o PPP em papel (PPP Eletrônico)?</span>
                        <i data-lucide="chevron-down" class="faq-icon w-5 h-5 text-brand-primary transition-transform duration-300 shrink-0"></i>
                    </button>
                    <div class="faq-content px-6 text-brand-muted text-sm sm:text-base leading-relaxed">
                        <p class="pb-5">O PPP Eletrônico é alimentado diretamente pelas informações enviadas no evento <strong>S-2240</strong> (com base no LTCAT). Por isso, manter os dados técnicos atualizados é essencial para a aposentadoria e segurança jurídica da empresa.</p>
                    </div>
                </div>

                <div class="faq-item bg-white border border-emerald-900/10 rounded-2xl overflow-hidden shadow-sm">
                    <button class="faq-trigger w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-brand-text hover:bg-brand-soft/40 transition-colors">
                        <span>Os certificados dos cursos NRs são válidos em todo o Brasil?</span>
                        <i data-lucide="chevron-down" class="faq-icon w-5 h-5 text-brand-primary transition-transform duration-300 shrink-0"></i>
                    </button>
                    <div class="faq-content px-6 text-brand-muted text-sm sm:text-base leading-relaxed">
                        <p class="pb-5">Sim! Todos os certificados seguem rigorosamente as exigências das Normas Regulamentadoras do MTE, com conteúdo programático, carga horária correta e assinatura de profissionais legalmente habilitados.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 9. CONTATO / ORÇAMENTO -->
    <section id="contato" class="py-20 lg:py-24 bg-brand-dark text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid lg:grid-cols-12 gap-12 items-start">
                <div class="lg:col-span-5 space-y-6">
                    <span class="text-emerald-400 font-bold text-xs sm:text-sm uppercase tracking-widest">Fale Conosco</span>
                    <h2 class="font-display font-black text-3xl sm:text-4xl text-white leading-tight">
                        Solicite seu <span class="text-emerald-400">Orçamento</span>
                    </h2>
                    <p class="text-emerald-100/80 text-base leading-relaxed">
                        Preencha o formulário ao lado e nossa equipe da Espaço Segurança do Trabalho retornará rapidamente com uma proposta sob medida.
                    </p>

                    <div class="space-y-4 pt-3">
                        <div class="flex items-start gap-4">
                            <div class="w-11 h-11 rounded-xl bg-brand-darker border border-white/10 flex items-center justify-center shrink-0">
                                <i data-lucide="phone" class="w-5 h-5 text-emerald-400"></i>
                            </div>
                            <div>
                                <div class="text-sm font-bold text-white">Telefone / WhatsApp</div>
                                <div class="text-emerald-100/75 text-sm">(82) 99999-9999</div>
                            </div>
                        </div>

                        <div class="flex items-start gap-4">
                            <div class="w-11 h-11 rounded-xl bg-brand-darker border border-white/10 flex items-center justify-center shrink-0">
                                <i data-lucide="mail" class="w-5 h-5 text-emerald-400"></i>
                            </div>
                            <div>
                                <div class="text-sm font-bold text-white">E-mail</div>
                                <div class="text-emerald-100/75 text-sm">contato@espacoseguranca.com.br</div>
                            </div>
                        </div>

                        <div class="flex items-start gap-4">
                            <div class="w-11 h-11 rounded-xl bg-brand-darker border border-white/10 flex items-center justify-center shrink-0">
                                <i data-lucide="map-pin" class="w-5 h-5 text-emerald-400"></i>
                            </div>
                            <div>
                                <div class="text-sm font-bold text-white">Endereço</div>
                                <div class="text-emerald-100/75 text-sm">Maceió - AL • Atendimento em toda a região</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Formulário -->
                <div class="lg:col-span-7">
                    <form id="contact-form" class="bg-white text-brand-text rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
                        <div class="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label for="nome" class="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">Nome Completo *</label>
                                <input type="text" id="nome" required placeholder="Seu nome"
                                       class="w-full px-4 py-3 rounded-xl bg-brand-bg border border-emerald-900/15 text-brand-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary">
                            </div>
                            <div>
                                <label for="empresa" class="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">Empresa (opcional)</label>
                                <input type="text" id="empresa" placeholder="Nome da empresa"
                                       class="w-full px-4 py-3 rounded-xl bg-brand-bg border border-emerald-900/15 text-brand-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary">
                            </div>
                        </div>

                        <div class="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label for="telefone" class="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">Telefone / WhatsApp *</label>
                                <input type="tel" id="telefone" required placeholder="(00) 00000-0000"
                                       class="w-full px-4 py-3 rounded-xl bg-brand-bg border border-emerald-900/15 text-brand-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary">
                            </div>
                            <div>
                                <label for="curso-select" class="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">Assunto / Curso Desejado *</label>
                                <select id="curso-select" required
                                        class="w-full px-4 py-3 rounded-xl bg-brand-bg border border-emerald-900/15 text-brand-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary">
                                    <option value="">Selecione uma opção...</option>
                                    <option value="NR-35: Trabalho em Altura">NR-35: Trabalho em Altura</option>
                                    <option value="NR-33: Espaço Confinado">NR-33: Espaço Confinado</option>
                                    <option value="NR-10: Segurança em Instalações Elétricas">NR-10: Segurança em Instalações Elétricas</option>
                                    <option value="NR-12: Segurança em Máquinas e Equipamentos">NR-12: Segurança em Máquinas e Equipamentos</option>
                                    <option value="NR-05: CIPA">NR-05: CIPA</option>
                                    <option value="NR-23: Brigada de Incêndio e Primeiros Socorros">NR-23: Brigada de Incêndio e Primeiros Socorros</option>
                                    <option value="Serviços de SST (PGR, PCMSO, LTCAT, eSocial)">Serviços de SST (PGR, PCMSO, LTCAT, eSocial)</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label for="mensagem" class="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">Mensagem / Quantidade de Alunos</label>
                            <textarea id="mensagem" rows="4" placeholder="Descreva sua necessidade..."
                                      class="w-full px-4 py-3 rounded-xl bg-brand-bg border border-emerald-900/15 text-brand-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary resize-none"></textarea>
                        </div>

                        <button type="submit" class="w-full bg-brand-primary hover:bg-brand-hover text-white font-extrabold py-4 rounded-xl shadow-lg shadow-brand-primary/25 transition-all flex items-center justify-center gap-2 text-base">
                            <i data-lucide="send" class="w-5 h-5"></i>
                            Enviar Solicitação de Orçamento
                        </button>

                        <!-- Feedback -->
                        <div id="form-feedback" class="hidden rounded-xl bg-brand-soft border border-brand-primary/40 text-brand-dark px-4 py-3.5 text-sm font-semibold flex items-center gap-3 fade-in">
                            <i data-lucide="check-circle-2" class="w-5 h-5 text-brand-primary shrink-0"></i>
                            <span>Solicitação enviada com sucesso! Nossa equipe entrará em contato em breve.</span>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- 10. FOOTER ESCURO (#04240F) -->
    <footer class="bg-brand-darker border-t border-white/10 text-emerald-100/75 pt-14 pb-8">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
                <!-- Logo no card branco -->
                <div>
                    <a href="#inicio" class="inline-block bg-white rounded-xl p-2.5 shadow-md mb-4">
                        <img src="WhatsApp Image 2026-12-22 at 12.07.01_2.jpeg" 
                             alt="Logo Espaço Segurança do Trabalho"
                             onerror="this.src='https://placehold.co/180x56/FFFFFF/009B3A?text=ESPACO+SEGURANCA'"
                             class="h-12 w-auto object-contain">
                    </a>
                    <p class="text-sm leading-relaxed">
                        <strong>Espaço Segurança do Trabalho</strong> — Capacitação normativa, laudos técnicos e gestão de SST com foco em proteger vidas e empresas.
                    </p>
                </div>

                <div>
                    <h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Links Rápidos</h4>
                    <ul class="space-y-2.5 text-sm">
                        <li><a href="#inicio" class="hover:text-emerald-400 transition-colors">Início</a></li>
                        <li><a href="#cursos" class="hover:text-emerald-400 transition-colors">Cursos NR</a></li>
                        <li><a href="#servicos" class="hover:text-emerald-400 transition-colors">Serviços SST</a></li>
                        <li><a href="#sobre" class="hover:text-emerald-400 transition-colors">Sobre Nós</a></li>
                        <li><a href="#faq" class="hover:text-emerald-400 transition-colors">FAQ</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Principais NRs</h4>
                    <ul class="space-y-2.5 text-sm">
                        <li><a href="#cursos" class="hover:text-emerald-400 transition-colors">NR-35 Trabalho em Altura</a></li>
                        <li><a href="#cursos" class="hover:text-emerald-400 transition-colors">NR-33 Espaço Confinado</a></li>
                        <li><a href="#cursos" class="hover:text-emerald-400 transition-colors">NR-10 Elétrica</a></li>
                        <li><a href="#cursos" class="hover:text-emerald-400 transition-colors">NR-12 Máquinas e Equipamentos</a></li>
                        <li><a href="#cursos" class="hover:text-emerald-400 transition-colors">NR-05 CIPA & NR-23 Brigada</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Atendimento</h4>
                    <ul class="space-y-2.5 text-sm">
                        <li class="flex items-start gap-2">
                            <i data-lucide="phone" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
                            <span>(82) 99999-9999</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i data-lucide="mail" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
                            <span>contato@espacoseguranca.com.br</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i data-lucide="clock" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
                            <span>Seg a Sex: 08h às 18h<br>Sábado: 08h às 12h</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/50">
                <p>© 2026 Espaço Segurança do Trabalho. Todos os direitos reservados.</p>
                <p>Conformidade total com as NRs do MTE e eSocial.</p>
            </div>
        </div>
    </footer>

    <!-- BOTÃO FLUTUANTE WHATSAPP -->
    <a href="https://wa.me/5582999999999?text=Olá!%20Gostaria%20de%20um%20orçamento%20da%20Espaço%20Segurança%20do%20Trabalho." 
       target="_blank" rel="noopener" aria-label="Falar no WhatsApp"
       class="fixed bottom-6 right-6 z-40 w-14 h-14 bg-brand-primary hover:bg-brand-hover text-white rounded-full shadow-2xl shadow-brand-primary/40 flex items-center justify-center transition-transform hover:scale-110">
        <i data-lucide="message-circle" class="w-7 h-7"></i>
    </a>

    <!-- MODAL DA EMENTA -->
    <div id="course-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-darker/80 backdrop-blur-sm">
        <div class="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl fade-in border border-emerald-900/10">
            <div class="bg-brand-dark text-white px-6 py-5 flex items-start justify-between gap-4">
                <div>
                    <span id="modal-code" class="inline-block px-3 py-1 rounded-full bg-brand-primary text-white font-black text-xs uppercase tracking-wider mb-2">NR-35</span>
                    <h3 id="modal-title" class="font-display font-bold text-xl leading-snug">Título do Curso</h3>
                </div>
                <button id="close-modal-btn" aria-label="Fechar modal" class="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>

            <div class="p-6 space-y-5">
                <div class="flex flex-wrap gap-3 text-xs font-semibold">
                    <span id="modal-hours" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-soft text-brand-dark"></span>
                    <span id="modal-validity" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-soft text-brand-dark"></span>
                </div>

                <div>
                    <h4 class="font-bold text-xs uppercase tracking-wider text-brand-muted mb-2.5">Conteúdo Programático (Ementa)</h4>
                    <ul id="modal-syllabus" class="space-y-2 text-sm text-brand-text"></ul>
                </div>

                <div class="pt-2">
                    <button id="modal-enroll-btn" class="w-full bg-brand-primary hover:bg-brand-hover text-white font-extrabold py-3.5 px-5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm">
                        Quero me Matricular / Solicitar Turma
                        <i data-lucide="arrow-right" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- MODAL DE LOGIN (ÁREA DO CLIENTE / ADMIN) -->
    <div id="portal-login-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-darker/85 backdrop-blur-sm">
        <div class="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl fade-in border border-emerald-900/10">
            <div class="bg-brand-dark text-white px-6 py-5 flex items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-brand-primary/25 text-emerald-400 flex items-center justify-center">
                        <i id="login-modal-icon" data-lucide="user-circle" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <h3 id="login-modal-title" class="font-display font-bold text-lg leading-tight">Área do Cliente</h3>
                        <p id="login-modal-subtitle" class="text-emerald-100/75 text-xs">Acesso ao Sistema Interno SST</p>
                    </div>
                </div>
                <button onclick="closePortalModal()" aria-label="Fechar login" class="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors">
                    <i data-lucide="x" class="w-5 h-5"></i>
                </button>
            </div>

            <!-- Seletor de Perfil -->
            <div class="px-6 pt-5">
                <div class="grid grid-cols-2 gap-2 p-1 bg-brand-bg rounded-xl border border-emerald-900/10">
                    <button id="tab-login-cliente" onclick="switchLoginTab('cliente')" class="py-2 rounded-lg text-sm font-bold transition-all bg-brand-primary text-white shadow-sm">
                        Cliente
                    </button>
                    <button id="tab-login-admin" onclick="switchLoginTab('admin')" class="py-2 rounded-lg text-sm font-bold transition-all text-brand-muted hover:text-brand-text">
                        Administrador
                    </button>
                </div>
            </div>

            <form id="portal-login-form" class="p-6 space-y-4">
                <div>
                    <label for="login-email" class="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">E-mail ou CNPJ</label>
                    <input type="text" id="login-email" required placeholder="seu@email.com.br"
                           class="w-full px-4 py-3 rounded-xl bg-brand-bg border border-emerald-900/15 text-brand-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary">
                </div>
                <div>
                    <label for="login-password" class="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">Senha</label>
                    <input type="password" id="login-password" required placeholder="••••••••"
                           class="w-full px-4 py-3 rounded-xl bg-brand-bg border border-emerald-900/15 text-brand-text focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary">
                </div>

                <div id="login-error" class="hidden rounded-xl bg-red-50 border border-red-200 text-red-700 px-3.5 py-2.5 text-xs font-semibold">
                    Credenciais inválidas. Utilize o botão de acesso rápido abaixo para testar.
                </div>

                <button type="submit" class="w-full bg-brand-primary hover:bg-brand-hover text-white font-extrabold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm">
                    <i data-lucide="log-in" class="w-4 h-4"></i>
                    Entrar no Sistema
                </button>

                <div class="pt-3 border-t border-emerald-900/10 text-center">
                    <p class="text-[11px] text-brand-muted mb-2">Ambiente de demonstração (1 clique):</p>
                    <button type="button" onclick="fillDemoCredentials()" class="text-xs font-bold text-brand-primary hover:underline">
                        Preencher credenciais de teste
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- PAINEL INTERNO (ÁREA DO CLIENTE & ADMINISTRADOR) -->
    <div id="portal-dashboard" class="hidden fixed inset-0 z-50 bg-brand-bg flex flex-col overflow-hidden fade-in">
        <!-- Barra Superior do Sistema -->
        <header class="bg-brand-darker text-white border-b border-white/10 px-4 sm:px-6 h-16 flex items-center justify-between shrink-0 shadow-md">
            <div class="flex items-center gap-3">
                <div class="bg-white rounded-lg px-2 py-1 hidden sm:flex items-center">
                    <img src="WhatsApp Image 2026-12-22 at 12.07.01_2.jpeg" alt="Logo"
                         onerror="this.src='https://placehold.co/120x36/FFFFFF/009B3A?text=ESPACO'"
                         class="h-7 w-auto object-contain">
                </div>
                <div>
                    <div class="flex items-center gap-2">
                        <span id="dash-role-badge" class="px-2 py-0.5 rounded-md bg-brand-primary text-white text-[10px] font-black uppercase tracking-wider">Cliente</span>
                        <h2 id="dash-title" class="font-display font-bold text-sm sm:text-base">Portal do Cliente SST</h2>
                    </div>
                    <p id="dash-user-name" class="text-[11px] text-emerald-100/70">Indústria Alagoana Ltda</p>
                </div>
            </div>

            <div class="flex items-center gap-2 sm:gap-3">
                <button onclick="logoutPortal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-red-500/80 text-white text-xs font-bold transition-colors">
                    <i data-lucide="log-out" class="w-4 h-4"></i>
                    Sair
                </button>
            </div>
        </header>

        <!-- Conteúdo do Painel -->
        <main class="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            <div class="max-w-7xl mx-auto space-y-6">
                <!-- VISÃO DO CLIENTE -->
                <div id="client-dashboard-view" class="hidden space-y-6">
                    <!-- Resumo KPIs -->
                    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-5 shadow-sm">
                            <div class="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">Status eSocial</div>
                            <div class="font-display font-black text-2xl text-brand-primary">Regular</div>
                            <div class="text-xs text-brand-muted mt-1">Último envio: Dez/2026</div>
                        </div>
                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-5 shadow-sm">
                            <div class="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">Laudos Vigentes</div>
                            <div class="font-display font-black text-2xl text-brand-text">3 / 3</div>
                            <div class="text-xs text-brand-muted mt-1">PGR, PCMSO e LTCAT</div>
                        </div>
                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-5 shadow-sm">
                            <div class="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">ASOs Ativos</div>
                            <div class="font-display font-black text-2xl text-brand-text">42</div>
                            <div class="text-xs text-brand-muted mt-1">2 exames próximos do vencimento</div>
                        </div>
                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-5 shadow-sm">
                            <div class="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">Certificados NR</div>
                            <div class="font-display font-black text-2xl text-brand-text">18</div>
                            <div class="text-xs text-brand-muted mt-1">Disponíveis para download</div>
                        </div>
                    </div>

                    <!-- Tabela Eventos eSocial do Cliente -->
                    <div class="bg-white border border-emerald-900/10 rounded-2xl shadow-sm overflow-hidden">
                        <div class="px-6 py-4 border-b border-emerald-900/10 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 class="font-display font-bold text-lg text-brand-text">Meus Eventos no eSocial SST</h3>
                                <p class="text-xs text-brand-muted">Acompanhe os recibos de transmissão da sua empresa</p>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-sm text-left">
                                <thead class="bg-brand-bg text-brand-muted text-xs uppercase">
                                    <tr>
                                        <th class="px-6 py-3 font-bold">Evento</th>
                                        <th class="px-6 py-3 font-bold">Descrição</th>
                                        <th class="px-6 py-3 font-bold">Competência</th>
                                        <th class="px-6 py-3 font-bold">Status</th>
                                        <th class="px-6 py-3 font-bold text-right">Recibo</th>
                                    </tr>
                                </thead>
                                <tbody id="client-esocial-tbody" class="divide-y divide-emerald-900/10"></tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Documentos & Laudos -->
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-6 shadow-sm">
                            <h3 class="font-display font-bold text-lg text-brand-text mb-4 flex items-center gap-2">
                                <i data-lucide="folder-open" class="w-5 h-5 text-brand-primary"></i>
                                Laudos e Programas
                            </h3>
                            <div class="space-y-3">
                                <div class="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-emerald-900/10">
                                    <div>
                                        <div class="font-bold text-sm text-brand-text">PGR (NR-01) - 2026/2027</div>
                                        <div class="text-xs text-brand-muted">Válido até Out/2027</div>
                                    </div>
                                    <button onclick="showPortalToast('Download do PGR (PDF) iniciado!')" class="px-3 py-1.5 rounded-lg bg-brand-primary text-white text-xs font-bold hover:bg-brand-hover">Baixar PDF</button>
                                </div>
                                <div class="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-emerald-900/10">
                                    <div>
                                        <div class="font-bold text-sm text-brand-text">PCMSO (NR-07) - 2026/2027</div>
                                        <div class="text-xs text-brand-muted">Válido até Out/2027</div>
                                    </div>
                                    <button onclick="showPortalToast('Download do PCMSO (PDF) iniciado!')" class="px-3 py-1.5 rounded-lg bg-brand-primary text-white text-xs font-bold hover:bg-brand-hover">Baixar PDF</button>
                                </div>
                                <div class="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-emerald-900/10">
                                    <div>
                                        <div class="font-bold text-sm text-brand-text">LTCAT - Laudo Técnico</div>
                                        <div class="text-xs text-brand-muted">Atualizado em Set/2026</div>
                                    </div>
                                    <button onclick="showPortalToast('Download do LTCAT (PDF) iniciado!')" class="px-3 py-1.5 rounded-lg bg-brand-primary text-white text-xs font-bold hover:bg-brand-hover">Baixar PDF</button>
                                </div>
                            </div>
                        </div>

                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-6 shadow-sm">
                            <h3 class="font-display font-bold text-lg text-brand-text mb-4 flex items-center gap-2">
                                <i data-lucide="award" class="w-5 h-5 text-brand-primary"></i>
                                Últimos Certificados NR
                            </h3>
                            <div class="space-y-3">
                                <div class="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-emerald-900/10">
                                    <div>
                                        <div class="font-bold text-sm text-brand-text">NR-35 Trabalho em Altura (8h)</div>
                                        <div class="text-xs text-brand-muted">Turma Dez/2026 • 6 colaboradores</div>
                                    </div>
                                    <button onclick="showPortalToast('Download dos certificados NR-35 iniciado!')" class="px-3 py-1.5 rounded-lg bg-white border border-brand-primary text-brand-primary text-xs font-bold hover:bg-brand-soft">Baixar ZIP</button>
                                </div>
                                <div class="flex items-center justify-between p-3 rounded-xl bg-brand-bg border border-emerald-900/10">
                                    <div>
                                        <div class="font-bold text-sm text-brand-text">NR-10 Básico (40h)</div>
                                        <div class="text-xs text-brand-muted">Turma Nov/2026 • 4 colaboradores</div>
                                    </div>
                                    <button onclick="showPortalToast('Download dos certificados NR-10 iniciado!')" class="px-3 py-1.5 rounded-lg bg-white border border-brand-primary text-brand-primary text-xs font-bold hover:bg-brand-soft">Baixar ZIP</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- VISÃO DO ADMINISTRADOR -->
                <div id="admin-dashboard-view" class="hidden space-y-6">
                    <!-- KPIs Admin -->
                    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-5 shadow-sm">
                            <div class="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">Empresas Ativas</div>
                            <div id="admin-kpi-clients" class="font-display font-black text-2xl text-brand-text">3</div>
                            <div class="text-xs text-brand-muted mt-1">Com gestão eSocial</div>
                        </div>
                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-5 shadow-sm">
                            <div class="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">Eventos Enviados</div>
                            <div class="font-display font-black text-2xl text-brand-primary">148</div>
                            <div class="text-xs text-brand-muted mt-1">No mês de Dez/2026</div>
                        </div>
                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-5 shadow-sm">
                            <div class="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">Orçamentos Recebidos</div>
                            <div id="admin-kpi-quotes" class="font-display font-black text-2xl text-brand-text">0</div>
                            <div class="text-xs text-brand-muted mt-1">Enviados pelo site</div>
                        </div>
                        <div class="bg-white border border-emerald-900/10 rounded-2xl p-5 shadow-sm">
                            <div class="text-xs font-bold text-brand-muted uppercase tracking-wider mb-1">Turmas Agendadas</div>
                            <div class="font-display font-black text-2xl text-brand-text">6</div>
                            <div class="text-xs text-brand-muted mt-1">Próximos 15 dias</div>
                        </div>
                    </div>

                    <!-- Gerenciar Clientes e eSocial -->
                    <div class="bg-white border border-emerald-900/10 rounded-2xl shadow-sm overflow-hidden">
                        <div class="px-6 py-4 border-b border-emerald-900/10 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 class="font-display font-bold text-lg text-brand-text">Gestão de Clientes & Status eSocial</h3>
                                <p class="text-xs text-brand-muted">Altere o status dos eventos dos clientes em tempo real</p>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-sm text-left">
                                <thead class="bg-brand-bg text-brand-muted text-xs uppercase">
                                    <tr>
                                        <th class="px-6 py-3 font-bold">Empresa</th>
                                        <th class="px-6 py-3 font-bold">CNPJ</th>
                                        <th class="px-6 py-3 font-bold">S-2210 / S-2220 / S-2240</th>
                                        <th class="px-6 py-3 font-bold text-right">Ação</th>
                                    </tr>
                                </thead>
                                <tbody id="admin-clients-tbody" class="divide-y divide-emerald-900/10"></tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Solicitações de Orçamento Recebidas pelo Formulário do Site -->
                    <div class="bg-white border border-emerald-900/10 rounded-2xl shadow-sm overflow-hidden">
                        <div class="px-6 py-4 border-b border-emerald-900/10">
                            <h3 class="font-display font-bold text-lg text-brand-text">Solicitações de Orçamento (Site)</h3>
                            <p class="text-xs text-brand-muted">Leads captados automaticamente pelo formulário da página inicial</p>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-sm text-left">
                                <thead class="bg-brand-bg text-brand-muted text-xs uppercase">
                                    <tr>
                                        <th class="px-6 py-3 font-bold">Nome</th>
                                        <th class="px-6 py-3 font-bold">Empresa</th>
                                        <th class="px-6 py-3 font-bold">WhatsApp</th>
                                        <th class="px-6 py-3 font-bold">Assunto / Curso</th>
                                        <th class="px-6 py-3 font-bold">Data</th>
                                    </tr>
                                </thead>
                                <tbody id="admin-quotes-tbody" class="divide-y divide-emerald-900/10"></tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <!-- Toast de Notificação do Painel -->
        <div id="portal-toast" class="hidden fixed bottom-6 right-6 z-50 bg-brand-darker text-white px-5 py-3 rounded-xl shadow-2xl border border-brand-primary/50 text-xs font-bold flex items-center gap-2 fade-in">
            <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400"></i>
            <span id="portal-toast-text">Ação realizada com sucesso!</span>
        </div>
    </div>

    <!-- JAVASCRIPT -->
    <script>
        const coursesData = [
            {
                id: 'esocial-gestao',
                code: 'eSocial SST',
                category: 'esocial',
                title: 'Gestão Mensal eSocial (S-2210, S-2220, S-2240)',
                selectValue: 'Serviços de SST (PGR, PCMSO, LTCAT, eSocial)',
                icon: 'database',
                hours: 'Assessoria Mensal',
                validity: 'Recibos e Conformidade',
                description: 'Transmissão completa e segura dos eventos obrigatórios de Saúde e Segurança do Trabalho direto para o ambiente do eSocial.',
                syllabus: [
                    'Evento S-2210: Comunicação de Acidente de Trabalho (CAT)',
                    'Evento S-2220: Monitoramento da Saúde do Trabalhador (ASO)',
                    'Evento S-2240: Condições Ambientais e Agentes Nocivos',
                    'Alimentação correta do PPP Eletrônico',
                    'Suporte direto à sua contabilidade e RH'
                ]
            },
            {
                id: 'pgr-ltcat',
                code: 'Laudos',
                category: 'esocial',
                title: 'PGR (NR-01) & LTCAT',
                selectValue: 'Serviços de SST (PGR, PCMSO, LTCAT, eSocial)',
                icon: 'file-badge',
                hours: 'Visita Técnica',
                validity: 'Vigência conforme norma',
                description: 'Elaboração e atualização do Programa de Gerenciamento de Riscos e do Laudo Técnico das Condições Ambientais.',
                syllabus: [
                    'Inventário de riscos físicos, químicos, biológicos e ergonômicos',
                    'Plano de ação e medidas de controle',
                    'Avaliação técnica para aposentadoria especial (LTCAT)',
                    'Base legal obrigatória para envio do evento S-2240'
                ]
            },
            {
                id: 'pcmso-aso',
                code: 'NR-07',
                category: 'saude',
                title: 'PCMSO & Gestão de ASO',
                selectValue: 'Serviços de SST (PGR, PCMSO, LTCAT, eSocial)',
                icon: 'stethoscope',
                hours: 'Acompanhamento Anual',
                validity: 'Renovação Anual',
                description: 'Programa de Controle Médico de Saúde Ocupacional com controle de exames admissionais, periódicos e demissionais.',
                syllabus: [
                    'Planejamento de exames clínicos e complementares',
                    'Emissão e controle de vencimento de ASOs',
                    'Relatório analítico anual de saúde',
                    'Integração com o evento S-2220 do eSocial'
                ]
            },
            {
                id: 'nr35',
                code: 'NR-35',
                category: 'nr',
                title: 'Trabalho em Altura',
                selectValue: 'NR-35: Trabalho em Altura',
                icon: 'arrow-up-circle',
                hours: '8 horas',
                validity: 'Validade: 2 anos',
                description: 'Capacitação teórica e prática para atividades executadas acima de 2 metros do nível inferior com risco de queda.',
                syllabus: [
                    'Normas e regulamentos aplicáveis ao trabalho em altura',
                    'Análise de Risco (AR) e Permissão de Trabalho (PT)',
                    'Sistemas de proteção coletiva, EPIs e inspeção',
                    'Noções de resgate e primeiros socorros em altura',
                    'Prática de nós, ancoragens e linha de vida'
                ]
            },
            {
                id: 'nr33',
                code: 'NR-33',
                category: 'nr',
                title: 'Espaço Confinado',
                selectValue: 'NR-33: Espaço Confinado',
                icon: 'box',
                hours: '16h / 40h',
                validity: 'Validade: 1 ano',
                description: 'Formação para trabalhadores autorizados, vigias e supervisores em áreas não projetadas para ocupação contínua.',
                syllabus: [
                    'Identificação e avaliação de espaços confinados',
                    'Monitoramento atmosférico e detecção de gases',
                    'Permissão de Entrada e Trabalho (PET)',
                    'Procedimentos de emergência e resgate',
                    'Simulação prática de entrada e salvamento'
                ]
            },
            {
                id: 'nr10',
                code: 'NR-10',
                category: 'nr',
                title: 'Segurança em Instalações Elétricas',
                selectValue: 'NR-10: Segurança em Instalações Elétricas',
                icon: 'zap',
                hours: '40h (Básico) / 8h (Reciclagem)',
                validity: 'Validade: 2 anos',
                description: 'Treinamento obrigatório para profissionais que atuam direta ou indiretamente com eletricidade.',
                syllabus: [
                    'Riscos elétricos e medidas de controle',
                    'Desenergização, bloqueio e sinalização',
                    'Equipamentos de Proteção Coletiva (EPC) e Individual (EPI)',
                    'Combate a incêndios em instalações elétricas',
                    'Primeiros socorros e RCP'
                ]
            },
            {
                id: 'nr12',
                code: 'NR-12',
                category: 'nr',
                title: 'Segurança em Máquinas e Equipamentos',
                selectValue: 'NR-12: Segurança em Máquinas e Equipamentos',
                icon: 'settings',
                hours: '8h a 16h',
                validity: 'Reciclagem periódica / mudança',
                description: 'Prevenção de acidentes na operação, manutenção, limpeza e ajuste de máquinas industriais.',
                syllabus: [
                    'Identificação de riscos mecânicos e elétricos',
                    'Proteções fixas, móveis e dispositivos de segurança',
                    'Procedimentos de bloqueio e etiquetagem (LOTO)',
                    'Inspeção diária e parada de emergência',
                    'Responsabilidades e sinalização de segurança'
                ]
            },
            {
                id: 'nr05',
                code: 'NR-05',
                category: 'saude',
                title: 'CIPA (Prevenção de Acidentes)',
                selectValue: 'NR-05: CIPA',
                icon: 'users',
                hours: '8h a 20h',
                validity: 'Mandato: 1 ano',
                description: 'Formação para membros da Comissão Interna de Prevenção de Acidentes e de Assédio.',
                syllabus: [
                    'Estudo do ambiente e condições de trabalho',
                    'Noções de acidentes e doenças ocupacionais',
                    'Investigação e análise de acidentes',
                    'Elaboração do Mapa de Riscos',
                    'Prevenção e combate ao assédio no trabalho'
                ]
            },
            {
                id: 'nr23',
                code: 'NR-23',
                category: 'saude',
                title: 'Brigada de Incêndio e Primeiros Socorros',
                selectValue: 'NR-23: Brigada de Incêndio e Primeiros Socorros',
                icon: 'flame',
                hours: '8h a 16h',
                validity: 'Validade: 1 ano',
                description: 'Preparação prática para combate a princípios de incêndio, evacuação e atendimento pré-hospitalar.',
                syllabus: [
                    'Teoria do fogo e classes de incêndio',
                    'Prática com extintores e hidrantes',
                    'Abandono de área e rota de fuga',
                    'Primeiros socorros: engasgo, hemorragias e RCP',
                    'Atuação coordenada da brigada'
                ]
            }
        ];

        const coursesGrid = document.getElementById('courses-grid');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const modal = document.getElementById('course-modal');
        const closeModalBtn = document.getElementById('close-modal-btn');
        const modalEnrollBtn = document.getElementById('modal-enroll-btn');
        const courseSelect = document.getElementById('curso-select');
        let currentSelectedCourseValue = '';

        window.goToEsocialForm = function() {
            courseSelect.value = 'Serviços de SST (PGR, PCMSO, LTCAT, eSocial)';
            document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
        };

        /**
         * Renderiza os cards de cursos e serviços de acordo com o filtro selecionado.
         * @param {string} filter - Categoria ('todos', 'esocial', 'nr', 'saude').
         */
        function renderCourses(filter = 'todos') {
            if (!coursesGrid) return;

            const filtered = filter === 'todos'
                ? coursesData
                : coursesData.filter(item => item.category === filter);

            coursesGrid.innerHTML = filtered.map(course => `
                <article class="bg-white border border-emerald-900/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-brand-primary transition-all fade-in group">
                    <div>
                        <div class="flex items-center justify-between gap-3 mb-4">
                            <span class="inline-block px-3 py-1 rounded-full bg-brand-soft text-brand-primary font-extrabold text-xs uppercase tracking-wider">
                                ${course.code}
                            </span>
                            <div class="w-10 h-10 rounded-xl bg-brand-bg text-brand-primary flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-colors">
                                <i data-lucide="${course.icon}" class="w-5 h-5"></i>
                            </div>
                        </div>

                        <h3 class="font-display font-bold text-lg text-brand-text mb-2 leading-snug">
                            ${course.title}
                        </h3>

                        <p class="text-brand-muted text-sm leading-relaxed mb-5">
                            ${course.description}
                        </p>
                    </div>

                    <div class="pt-4 border-t border-emerald-900/10 space-y-4">
                        <div class="flex flex-wrap items-center gap-3 text-xs font-semibold text-brand-muted">
                            <span class="inline-flex items-center gap-1.5">
                                <i data-lucide="clock" class="w-4 h-4 text-brand-primary"></i>
                                ${course.hours}
                            </span>
                            <span class="inline-flex items-center gap-1.5">
                                <i data-lucide="shield-check" class="w-4 h-4 text-brand-primary"></i>
                                ${course.validity}
                            </span>
                        </div>

                        <button onclick="openCourseModal('${course.id}')"
                                class="w-full py-2.5 px-4 rounded-xl bg-brand-bg hover:bg-brand-primary text-brand-dark hover:text-white font-bold text-sm transition-all flex items-center justify-center gap-2 border border-emerald-900/10 hover:border-brand-primary">
                            Ver Ementa / Detalhes
                            <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </button>
                    </div>
                </article>
            `).join('');

            if (window.lucide) {
                lucide.createIcons();
            }
        }

        /**
         * Abre o modal com os detalhes e ementa do curso/serviço selecionado.
         * @param {string} courseId - Identificador único do item em coursesData.
         */
        window.openCourseModal = function(courseId) {
            const course = coursesData.find(item => item.id === courseId);
            if (!course) return;

            currentSelectedCourseValue = course.selectValue;
            document.getElementById('modal-code').textContent = course.code;
            document.getElementById('modal-title').textContent = course.title;
            document.getElementById('modal-hours').innerHTML = `<i data-lucide="clock" class="w-4 h-4 text-brand-primary"></i> ${course.hours}`;
            document.getElementById('modal-validity').innerHTML = `<i data-lucide="shield-check" class="w-4 h-4 text-brand-primary"></i> ${course.validity}`;
            document.getElementById('modal-syllabus').innerHTML = course.syllabus
                .map(topic => `<li class="flex items-start gap-2.5"><i data-lucide="check-circle-2" class="w-4 h-4 text-brand-primary shrink-0 mt-0.5"></i><span>${topic}</span></li>`)
                .join('');

            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';

            if (window.lucide) {
                lucide.createIcons();
            }
        };

        function closeModal() {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }

        closeModalBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

        modalEnrollBtn.addEventListener('click', () => {
            closeModal();
            if (currentSelectedCourseValue) courseSelect.value = currentSelectedCourseValue;
            document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
        });

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => {
                    b.classList.remove('bg-brand-primary', 'text-white', 'shadow-md');
                    b.classList.add('bg-white', 'text-brand-text', 'border', 'border-emerald-900/15');
                });
                btn.classList.remove('bg-white', 'text-brand-text', 'border', 'border-emerald-900/15');
                btn.classList.add('bg-brand-primary', 'text-white', 'shadow-md');
                renderCourses(btn.dataset.filter);
            });
        });

        document.querySelectorAll('.faq-trigger').forEach(trigger => {
            trigger.addEventListener('click', () => {
                const item = trigger.parentElement;
                const isActive = item.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                if (!isActive) item.classList.add('active');
            });
        });

        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
        });

        const contactForm = document.getElementById('contact-form');
        const formFeedback = document.getElementById('form-feedback');
        
        // Dados simulados do sistema interno (Clientes, Eventos e Orçamentos)
        const portalState = {
            currentRole: 'cliente',
            clients: [
                { id: 1, name: 'Indústria Alagoana Ltda', cnpj: '12.345.678/0001-90', status: 'Transmitido' },
                { id: 2, name: 'Obra Norte Engenharia', cnpj: '98.765.432/0001-12', status: 'Em Validação' },
                { id: 3, name: 'Comércio Maceió Center', cnpj: '45.678.901/0001-55', status: 'Transmitido' }
            ],
            esocialEvents: [
                { code: 'S-2210', desc: 'Comunicação de Acidente de Trabalho (CAT)', period: 'Dez/2026', status: 'Transmitido', receipt: '1.2.202612.000184' },
                { code: 'S-2220', desc: 'Monitoramento da Saúde do Trabalhador (ASO)', period: 'Dez/2026', status: 'Transmitido', receipt: '1.2.202612.000209' },
                { code: 'S-2240', desc: 'Condições Ambientais e Agentes Nocivos', period: 'Dez/2026', status: 'Transmitido', receipt: '1.2.202612.000315' }
            ],
            quotes: []
        };

        /**
         * Captura o envio do formulário de contato e salva na lista do Administrador.
         */
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('nome').value.trim();
            const empresa = document.getElementById('empresa').value.trim() || 'Não informada';
            const telefone = document.getElementById('telefone').value.trim();
            const assunto = document.getElementById('curso-select').value;
            const data = new Date().toLocaleDateString('pt-BR');

            portalState.quotes.unshift({ nome, empresa, telefone, assunto, data });
            renderAdminDashboard();

            formFeedback.classList.remove('hidden');
            contactForm.reset();
            setTimeout(() => formFeedback.classList.add('hidden'), 6000);
        });

        // === FUNÇÕES DO MODAL DE LOGIN E PAINEL INTERNO ===
        const portalLoginModal = document.getElementById('portal-login-modal');
        const portalDashboard = document.getElementById('portal-dashboard');
        const loginForm = document.getElementById('portal-login-form');
        const loginError = document.getElementById('login-error');

        window.openPortalModal = function(role = 'cliente') {
            switchLoginTab(role);
            loginError.classList.add('hidden');
            portalLoginModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            if (window.lucide) lucide.createIcons();
        };

        window.closePortalModal = function() {
            portalLoginModal.classList.add('hidden');
            document.body.style.overflow = '';
        };

        window.switchLoginTab = function(role) {
            portalState.currentRole = role;
            const tabCliente = document.getElementById('tab-login-cliente');
            const tabAdmin = document.getElementById('tab-login-admin');
            const title = document.getElementById('login-modal-title');
            const subtitle = document.getElementById('login-modal-subtitle');
            const icon = document.getElementById('login-modal-icon');

            if (role === 'cliente') {
                tabCliente.className = 'py-2 rounded-lg text-sm font-bold transition-all bg-brand-primary text-white shadow-sm';
                tabAdmin.className = 'py-2 rounded-lg text-sm font-bold transition-all text-brand-muted hover:text-brand-text';
                title.textContent = 'Área do Cliente';
                subtitle.textContent = 'Acesso ao Sistema Interno SST';
                icon.setAttribute('data-lucide', 'user-circle');
            } else {
                tabAdmin.className = 'py-2 rounded-lg text-sm font-bold transition-all bg-brand-primary text-white shadow-sm';
                tabCliente.className = 'py-2 rounded-lg text-sm font-bold transition-all text-brand-muted hover:text-brand-text';
                title.textContent = 'Área do Administrador';
                subtitle.textContent = 'Painel de Gestão Espaço SST';
                icon.setAttribute('data-lucide', 'shield');
            }
            if (window.lucide) lucide.createIcons();
        };

        window.fillDemoCredentials = function() {
            const emailInput = document.getElementById('login-email');
            const passInput = document.getElementById('login-password');
            if (portalState.currentRole === 'cliente') {
                emailInput.value = 'cliente@industriaalagoana.com.br';
                passInput.value = '123456';
            } else {
                emailInput.value = 'admin@espacoseguranca.com.br';
                passInput.value = 'admin123';
            }
            loginError.classList.add('hidden');
        };

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const pass = document.getElementById('login-password').value.trim();

            if (!email || !pass) {
                loginError.classList.remove('hidden');
                return;
            }

            closePortalModal();
            openDashboard(portalState.currentRole);
        });

        function openDashboard(role) {
            const clientView = document.getElementById('client-dashboard-view');
            const adminView = document.getElementById('admin-dashboard-view');
            const badge = document.getElementById('dash-role-badge');
            const title = document.getElementById('dash-title');
            const userName = document.getElementById('dash-user-name');

            if (role === 'cliente') {
                clientView.classList.remove('hidden');
                adminView.classList.add('hidden');
                badge.textContent = 'Cliente';
                title.textContent = 'Portal do Cliente SST';
                userName.textContent = 'Indústria Alagoana Ltda • CNPJ 12.345.678/0001-90';
                renderClientDashboard();
            } else {
                adminView.classList.remove('hidden');
                clientView.classList.add('hidden');
                badge.textContent = 'Admin';
                title.textContent = 'Painel Administrativo';
                userName.textContent = 'Espaço Segurança do Trabalho • Gestão Geral';
                renderAdminDashboard();
            }

            portalDashboard.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            if (window.lucide) lucide.createIcons();
        }

        window.logoutPortal = function() {
            portalDashboard.classList.add('hidden');
            document.body.style.overflow = '';
            loginForm.reset();
        };

        function renderClientDashboard() {
            const tbody = document.getElementById('client-esocial-tbody');
            tbody.innerHTML = portalState.esocialEvents.map(ev => `
                <tr class="hover:bg-brand-bg/50">
                    <td class="px-6 py-4 font-display font-black text-brand-primary">${ev.code}</td>
                    <td class="px-6 py-4 text-brand-text font-medium">${ev.desc}</td>
                    <td class="px-6 py-4 text-brand-muted">${ev.period}</td>
                    <td class="px-6 py-4">
                        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-soft text-brand-primary font-bold text-xs">
                            <span class="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
                            ${ev.status}
                        </span>
                    </td>
                    <td class="px-6 py-4 text-right">
                        <button onclick="showPortalToast('Recibo ${ev.receipt} baixado!')" class="text-xs font-bold text-brand-primary hover:underline">
                            Baixar Recibo
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        function renderAdminDashboard() {
            const clientsTbody = document.getElementById('admin-clients-tbody');
            const quotesTbody = document.getElementById('admin-quotes-tbody');
            document.getElementById('admin-kpi-clients').textContent = portalState.clients.length;
            document.getElementById('admin-kpi-quotes').textContent = portalState.quotes.length;

            clientsTbody.innerHTML = portalState.clients.map(c => {
                const isDone = c.status === 'Transmitido';
                return `
                    <tr class="hover:bg-brand-bg/50">
                        <td class="px-6 py-4 font-bold text-brand-text">${c.name}</td>
                        <td class="px-6 py-4 text-brand-muted font-mono text-xs">${c.cnpj}</td>
                        <td class="px-6 py-4">
                            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${isDone ? 'bg-brand-soft text-brand-primary' : 'bg-amber-50 text-amber-700'}">
                                ${c.status}
                            </span>
                        </td>
                        <td class="px-6 py-4 text-right">
                            <button onclick="toggleClientStatus(${c.id})" class="px-3 py-1.5 rounded-lg bg-brand-bg border border-emerald-900/15 hover:border-brand-primary text-xs font-bold text-brand-text transition-colors">
                                Alternar Status
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            if (portalState.quotes.length === 0) {
                quotesTbody.innerHTML = `
                    <tr>
                        <td colspan="5" class="px-6 py-6 text-center text-brand-muted text-xs">
                            Nenhum orçamento enviado ainda nesta sessão. Envie um teste pelo formulário do site!
                        </td>
                    </tr>
                `;
            } else {
                quotesTbody.innerHTML = portalState.quotes.map(q => `
                    <tr class="hover:bg-brand-bg/50">
                        <td class="px-6 py-3.5 font-bold text-brand-text">${q.nome}</td>
                        <td class="px-6 py-3.5 text-brand-muted">${q.empresa}</td>
                        <td class="px-6 py-3.5 text-brand-muted">${q.telefone}</td>
                        <td class="px-6 py-3.5 text-brand-text font-medium">${q.assunto}</td>
                        <td class="px-6 py-3.5 text-brand-muted text-xs">${q.data}</td>
                    </tr>
                `).join('');
            }
        }

        window.toggleClientStatus = function(clientId) {
            const client = portalState.clients.find(c => c.id === clientId);
            if (!client) return;
            client.status = client.status === 'Transmitido' ? 'Em Validação' : 'Transmitido';
            renderAdminDashboard();
            showPortalToast(`Status de ${client.name} atualizado para "${client.status}".`);
        };

        window.showPortalToast = function(msg) {
            const toast = document.getElementById('portal-toast');
            document.getElementById('portal-toast-text').textContent = msg;
            toast.classList.remove('hidden');
            if (window.lucide) lucide.createIcons();
            setTimeout(() => toast.classList.add('hidden'), 3000);
        };

        document.addEventListener('DOMContentLoaded', () => {
            renderCourses('todos');
            lucide.createIcons();
        });
    </script>
</body>
</html>
