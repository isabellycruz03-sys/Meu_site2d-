* ==========================================================================
   VARIÁVEIS E CONFIGURAÇÃO GLOBAL
   ========================================================================== */
:root {
    --primary-color: #1e3a8a;       /* Azul Escuro Institucional */
    --primary-hover: #1d4ed8;
    --secondary-color: #0d9488;     /* Verde Tecla Confiança */
    --accent-color: #e11d48;        /* Vermelho Alerta/Ação */
    --accent-hover: #be123c;
    --bg-light: #f8fafc;
    --bg-white: #ffffff;
    --text-dark: #0f172a;
    --text-muted: #475569;
    --border-color: #e2e8f0;
    
    --radius-main: 16px;
    --radius-btn: 12px;
    --shadow-main: 0 10px 30px rgba(0, 0, 0, 0.1);
    --shadow-hover: 0 15px 35px rgba(0, 0, 0, 0.15);
    
    --font-heading: 'Poppins', sans-serif;
    --font-body: 'Inter', sans-serif;
    --font-base: 16px;
}

*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
    font-size: var(--font-base);
}

body {
    font-family: var(--font-body);
    color: var(--text-dark);
    background-color: var(--bg-light);
    line-height: 1.6;
    overflow-x: hidden;
}

.container {
    width: min(90%, 1200px);
    margin: 0 auto;
}

/* ==========================================================================
   BARRA DE ACESSIBILIDADE
   ========================================================================== */
.accessibility-bar {
    background-color: #0f172a;
    color: #ffffff;
    padding: 8px 0;
    font-size: 0.875rem;
}

.access-container {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
}

.access-buttons {
    display: flex;
    gap: 8px;
}

.access-buttons button {
    background: #334155;
    color: #fff;
    border: none;
    padding: 4px 10px;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease;
}

.access-buttons button:hover {
    background: #475569;
}

/* ==========================================================================
   HEADER PRINCIPAL
   ========================================================================== */
.main-header {
    background: var(--bg-white);
    border-bottom: 1px solid var(--border-color);
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0,0,0,0.03);
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 0;
}

.logo {
    font-family: var(--font-heading);
    font-size: clamp(1.2rem, 2vw, 1.5rem);
    color: var(--primary-color);
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 8px;
}

.nav-menu {
    display: flex;
    gap: clamp(12px, 2vw, 28px);
}

.nav-menu a {
    text-decoration: none;
    color: var(--text-muted);
    font-weight: 500;
    transition: color 0.2s ease;
}

.nav-menu a:hover {
    color: var(--primary-color);
}

/* ==========================================================================
   BOTÕES E TIPOGRAFIA FLUIDA
   ========================================================================== */
.btn {
    display: inline-block;
    padding: 12px 24px;
    border-radius: var(--radius-btn);
    font-family: var(--font-heading);
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    border: none;
    transition: all 0.25s ease;
    text-align: center;
}

.btn-primary {
    background-color: var(--primary-color);
    color: #ffffff;
}

.btn-primary:hover {
    background-color: var(--primary-hover);
    transform: translateY(-2px);
    box-shadow: var(--shadow-main);
}

.btn-accent {
    background-color: var(--accent-color);
    color: #ffffff;
}

.btn-accent:hover {
    background-color: var(--accent-hover);
    transform: translateY(-2px);
}

.btn-outline {
    background-color: transparent;
    color: var(--primary-color);
    border: 2px solid var(--primary-color);
}

.btn-outline:hover {
    background-color: var(--primary-color);
    color: #ffffff;
}

.btn-large {
    padding: 16px 32px;
    font-size: clamp(1rem, 1.5vw, 1.15rem);
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */
.hero-section {
    padding: clamp(40px, 8vw, 90px) 0;
    background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%);
}

.hero-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(clamp(300px, 45%, 100%), 1fr));
    gap: clamp(24px, 4vw, 48px);
    align-items: center;
}

.badge {
    display: inline-block;
    background-color: #dbeafe;
    color: var(--primary-color);
    font-weight: 700;
    font-size: 0.85rem;
    padding: 6px 14px;
    border-radius: 20px;
    margin-bottom: 16px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.hero-content h1 {
    font-family: var(--font-heading);
    font-size: clamp(2rem, 4vw, 3.2rem);
    line-height: 1.2;
    color: var(--text-dark);
    margin-bottom: 20px;
}

.highlight {
    color: var(--primary-color);
}

.hero-content p {
    font-size: clamp(1rem, 1.2vw, 1.2rem);
    color: var(--text-muted);
    margin-bottom: 32px;
}

.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 40px;
}

.hero-stats {
    display: flex;
    gap: clamp(16px, 3vw, 32px);
    border-top: 1px solid var(--border-color);
    padding-top: 24px;
}

.stat-item strong {
    display: block;
    font-size: clamp(1.5rem, 2.5vw, 2.2rem);
    color: var(--primary-color);
    font-family: var(--font-heading);
}

.stat-item span {
    font-size: 0.875rem;
    color: var(--text-muted);
}

.hero-card {
    background: var(--bg-white);
    padding: clamp(24px, 4vw, 36px);
    border-radius: var(--radius-main);
    box-shadow: var(--shadow-main);
    border: 1px solid var(--border-color);
}

.hero-card h3 {
    font-family: var(--font-heading);
    color: var(--accent-color);
    margin-bottom: 16px;
    font-size: 1.25rem;
}

.hero-card ul {
    list-style: none;
    margin-bottom: 24px;
}

.hero-card li {
    position: relative;
    padding-left: 24px;
    margin-bottom: 12px;
    color: var(--text-muted);
}

.hero-card li::before {
    content: "•";
    color: var(--accent-color);
    font-size: 1.5rem;
    position: absolute;
    left: 8px;
    top: -4px;
}

.card-footer {
    background-color: #fff1f2;
    padding: 12px;
    border-radius: 8px;
    text-align: center;
    font-weight: 600;
    color: var(--accent-color);
    font-size: 0.9rem;
}

/* ==========================================================================
   SEÇÃO DE ABAS
   ========================================================================== */
.tabs-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background-color: var(--bg-white);
}

.section-title {
    text-align: center;
    max-width: 700px;
    margin: 0 auto 48px auto;
}

.section-title h2 {
    font-family: var(--font-heading);
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    color: var(--text-dark);
    margin-bottom: 12px;
}

.section-title p {
    color: var(--text-muted);
    font-size: 1.1rem;
}

.tab-buttons {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 32px;
    flex-wrap: wrap;
}

.tab-btn {
    padding: 12px 28px;
    border: 2px solid var(--border-color);
    background: transparent;
    border-radius: 30px;
    font-family: var(--font-heading);
    font-weight: 600;
    color: var(--text-muted);
    cursor: pointer;
    transition: all 0.3s ease;
}

.tab-btn.active, .tab-btn:hover {
    background-color: var(--primary-color);
    color: #ffffff;
    border-color: var(--primary-color);
}

.tab-panel {
    display: none;
}

.tab-panel.active {
    display: block;
    animation: fadeIn 0.4s ease-in-out;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
}

.tab-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(clamp(280px, 45%, 100%), 1fr));
    gap: clamp(24px, 4vw, 40px);
    background: var(--bg-light);
    padding: clamp(24px, 4vw, 40px);
    border-radius: var(--radius-main);
    box-shadow: var(--shadow-main);
}

.check-list {
    list-style: none;
    margin-top: 16px;
}

.check-list li {
    padding-left: 28px;
    position: relative;
    margin-bottom: 10px;
    font-weight: 500;
}

.check-list li::before {
    content: "✓";
    position: absolute;
    left: 0;
    color: var(--secondary-color);
    font-weight: 800;
}

.tab-box-highlight {
    background: var(--primary-color);
    color: #ffffff;
    padding: 28px;
    border-radius: var(--radius-main);
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.tab-box-highlight h4 {
    font-family: var(--font-heading);
    font-size: 1.4rem;
    margin-bottom: 12px;
}

/* ==========================================================================
   CARROSSEL DE PILARES
   ========================================================================== */
.carousel-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background-color: var(--bg-light);
}

.carousel-container {
    position: relative;
    display: flex;
    align-items: center;
}

.carousel-track-wrapper {
    overflow: hidden;
    width: 100%;
    border-radius: var(--radius-main);
}

.carousel-track {
    display: flex;
    transition: transform 0.4s ease-in-out;
    gap: 24px;
}

.carousel-card {
    min-width: calc(100% - 0px);
    background: var(--bg-white);
    padding: 36px;
    border-radius: var(--radius-main);
    box-shadow: var(--shadow-main);
    border: 1px solid var(--border-color);
    box-sizing: border-box;
}

@media (min-width: 768px) {
    .carousel-card {
        min-width: calc(50% - 12px);
    }
}

@media (min-width: 1024px) {
    .carousel-card {
        min-width: calc(33.333% - 16px);
    }
}

.carousel-card .icon-box {
    font-size: 2.5rem;
    margin-bottom: 16px;
}

.carousel-card h3 {
    font-family: var(--font-heading);
    color: var(--primary-color);
    margin-bottom: 12px;
}

.carousel-nav {
    background: var(--bg-white);
    border: 1px solid var(--border-color);
    width: 44px;
    height: 44px;
    border-radius: 50%;
    cursor: pointer;
    box-shadow: var(--shadow-main);
    position: absolute;
    z-index: 10;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.carousel-nav:hover {
    background: var(--primary-color);
    color: #fff;
}

.carousel-nav.prev { left: -20px; }
.carousel-nav.next { right: -20px; }

.carousel-dots {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 24px;
}

.dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--border-color);
    cursor: pointer;
    transition: background 0.3s ease;
}

.dot.active {
    background: var(--primary-color);
    width: 28px;
    border-radius: 6px;
}

/* ==========================================================================
   DEPOIMENTOS
   ========================================================================== */
.testimonials-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background-color: var(--bg-white);
}

.testimonials-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(clamp(280px, 30%, 100%), 1fr));
    gap: clamp(20px, 3vw, 32px);
}

.testimonial-card {
    background: var(--bg-light);
    padding: 32px;
    border-radius: var(--radius-main);
    box-shadow: var(--shadow-main);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.quote {
    font-style: italic;
    color: var(--text-muted);
    margin-bottom: 24px;
}

.author-info strong {
    display: block;
    color: var(--primary-color);
    font-family: var(--font-heading);
}

.author-info span {
    font-size: 0.85rem;
    color: var(--text-muted);
}

/* ==========================================================================
   ACORDEÃO FAQ
   ========================================================================== */
.faq-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background: var(--bg-light);
}

.accordion-container {
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.accordion-item {
    background: var(--bg-white);
    border-radius: var(--radius-main);
    border: 1px solid var(--border-color);
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.03);
}

.accordion-header {
    width: 100%;
    padding: 20px 24px;
    background: none;
    border: none;
    text-align: left;
    font-family: var(--font-heading);
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--text-dark);
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.accordion-header span.icon {
    font-size: 1.4rem;
    transition: transform 0.3s ease;
}

.accordion-item.active .accordion-header span.icon {
    transform: rotate(45deg);
}

.accordion-body {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s cubic-bezier(0, 1, 0, 1), padding 0.3s ease;
    padding: 0 24px;
    color: var(--text-muted);
}

.accordion-item.active .accordion-body {
    max-height: 500px;
    padding: 0 24px 20px 24px;
    transition: max-height 0.3s ease-in-out, padding 0.3s ease;
}

/* ==========================================================================
   CTA FINAL E RODAPÉ
   ========================================================================== */
.cta-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background: var(--primary-color);
    color: #ffffff;
}

.cta-box {
    text-align: center;
    max-width: 800px;
}

.cta-box h2 {
    font-family: var(--font-heading);
    font-size: clamp(2rem, 3.5vw, 2.8rem);
    margin-bottom: 16px;
}

.cta-box p {
    font-size: 1.15rem;
    margin-bottom: 32px;
    opacity: 0.9;
}

.cta-form {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 16px;
    margin-bottom: 20px;
}

.cta-form input, .cta-form select {
    padding: 16px;
    border-radius: var(--radius-btn);
    border: none;
    font-size: 1rem;
    width: 100%;
}

.cta-guarantee {
    font-size: 0.85rem;
    opacity: 0.8;
}

.main-footer {
    background: #0f172a;
    color: #94a3b8;
    padding: 60px 0 20px 0;
    font-size: 0.9rem;
}

.footer-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 40px;
    margin-bottom: 40px;
}

.footer-logo {
    color: #ffffff;
    margin-bottom: 16px;
}

.main-footer h4 {
    color: #ffffff;
    font-family: var(--font-heading);
    margin-bottom: 16px;
}

.main-footer ul {
    list-style: none;
}

.main-footer ul li {
    margin-bottom: 8px;
}

.main-footer a {
    color: #94a3b8;
    text-decoration: none;
    transition: color 0.2s;
}

.main-footer a:hover {
    color: #ffffff;
}

.footer-bottom {
    border-top: 1px solid #1e293b;
    padding-top: 20px;
    text-align: center;
    font-size: 0.8rem;
}

/* ==========================================================================
   BLINDAGEM DO MODO DE ALTO CONTRASTE (SELETOR EXATO REQUISITADO)
   ========================================================================== */
body.high-contrast, body.high-contrast *:not(i):not(.icon) {
    background-color: #000 !important;
    color: #fff !important;
    border: 1px solid #ff0 !important;
    background-image: none !important;
    box-shadow: none !important;
    text-shadow: none !important;
}body.high-contrast a, body.high-contrast button {
    color: #ff0 !important;
    text-decoration: underline !important;
    font-weight: bold !important;
}

/* Responsividade Menu */
@media (max-width: 768px) {
    .nav-menu {
        display: none;
    }
}
script.js
JavaScript
document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       1. CONTROLE DE ACESSIBILIDADE (FONTE E ALTO CONTRASTE)
       ========================================================================== */
    let tamanhoFonteAtual = 16;
    const btnAumentar = document.getElementById('btn-font-increase');
    const btnDiminuir = document.getElementById('btn-font-decrease');
    const btnContraste = document.getElementById('btn-contrast');

    btnAumentar.addEventListener('click', () => {
        let novaFonte = tamanhoFonteAtual + 2;
        if (novaFonte >= 12 && novaFonte <= 24) {
            tamanhoFonteAtual = novaFonte;
            document.documentElement.style.fontSize = `${tamanhoFonteAtual}px`;
        }
    });

    btnDiminuir.addEventListener('click', () => {
        let novaFonte = tamanhoFonteAtual - 2;
        if (novaFonte >= 12 && novaFonte <= 24) {
            tamanhoFonteAtual = novaFonte;
            document.documentElement.style.fontSize = `${tamanhoFonteAtual}px`;
        }
    });

    btnContraste.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });

    /* ==========================================================================
       2. GERENCIAMENTO DE ABAS
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            tabPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            const targetTab = btn.getAttribute('data-tab');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    /* ==========================================================================
       3. CARROSSEL VIA ARRAY DE OBJETOS
       ========================================================================== */
    const pilaresDados = [
        {
            icone: "🎯",
            titulo: "1. Diagnóstico & Clima Escolar",
            descricao: "Mapeamento quantitativo e qualitativo das relações interpessoais da instituição através de formulários anônimos e auditoria interna."
        },
        {
            icone: "🧑‍🏫",
            titulo: "2. Capacitação Docente",
            descricao: "Treinamentos práticos com psicopedagogos para o corpo docente identificar sinais precoces de bullying e aplicar comunicação não-violenta."
        },
        {
            icone: "📢",
            titulo: "3. Canal Seguro de Escuta",
            descricao: "Implementação de tecnologia de acolhimento seguro para denúncias e mediação de conflitos sem exposição da vítima."
        },
        {
            icone: "⚖️",
            titulo: "4. Compliance & Lei 13.185",
            descricao: "Ajuste completo da documentação do regimento interno, garantindo proteção jurídica total para a escola diante do Ministério Público."
        }
    ];

    const carouselTrack = document.getElementById('carousel-track');
    const carouselDots = document.getElementById('carousel-dots');

    function renderizarCarrossel() {
        carouselTrack.innerHTML = '';
        carouselDots.innerHTML = '';

        pilaresDados.forEach((pilar, index) => {
            const card = document.createElement('div');
            card.className = 'carousel-card';
            card.innerHTML = `
                <div class="icon-box">${pilar.icone}</div>
                <h3>${pilar.titulo}</h3>
                <p>${pilar.descricao}</p>
            `;
            carouselTrack.appendChild(card);

            const dot = document.createElement('div');
            dot.className = `dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => irParaSlide(index));
            carouselDots.appendChild(dot);
        });
    }

    let indexSlideAtual = 0;

    function atualizarCarrossel() {
        const cards = document.querySelectorAll('.carousel-card');
        if (cards.length === 0) return;
        
        const cardWidth = cards[0].offsetWidth + 24; // incluindo gap
        carouselTrack.style.transform = `translateX(-${indexSlideAtual * cardWidth}px)`;

        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === indexSlideAtual);
        });
    }

    function irParaSlide(index) {
        indexSlideAtual = index;
        atualizarCarrossel();
    }

    document.getElementById('carousel-next').addEventListener('click', () => {
        const maxSlides = pilaresDados.length - 1;
        indexSlideAtual = indexSlideAtual >= maxSlides ? 0 : indexSlideAtual + 1;
        atualizarCarrossel();
    });

    document.getElementById('carousel-prev').addEventListener('click', () => {
        const maxSlides = pilaresDados.length - 1;
        indexSlideAtual = indexSlideAtual <= 0 ? maxSlides : indexSlideAtual - 1;
        atualizarCarrossel();
    });

    renderizarCarrossel();
    window.addEventListener('resize', atualizarCarrossel);

    /* ==========================================================================
       4. ACORDEÃO FAQ VIA ARRAY DE OBJETOS
       ========================================================================== */
    const faqDados = [
        {
            pergunta: "A escola realmente tem obrigação legal de prevenir o bullying?",
            resposta: "Sim. A Lei Federal Nº 13.185/2015 exige expressamente que escolas, clubes e agremiações adotem medidas contínuas de prevenção e combate ao bullying. A inércia pode gerar penalidades legais e indenizações severas."
        },
        {
            pergunta: "Quanto tempo leva a implementação da metodologia Escola Segura?",
            resposta: "A implementação inicial ocorre em até 15 dias úteis, englobando a auditoria interna, liberação do canal de escuta e primeiros workshops para coordenadores e professores."
        },
        {
            pergunta: "Como funciona a garantia de sigilo nos relatos dos estudantes?",
            resposta: "Disponibilizamos uma plataforma criptografada de comunicação na qual o estudante pode relatar incidentes de forma 100% anônima ou identificada apenas para a equipe de psicologia da escola."
        },
        {
            pergunta: "O programa se aplica a escolas de pequeno porte?",
            resposta: "Sim. A metodologia é modular e ajustada ao tamanho e orçamento de qualquer instituição de ensino, desde a educação infantil até o ensino médio."
        }
    ];

    const accordionContainer = document.getElementById('accordion-container');

    function renderizarAccordion() {
        accordionContainer.innerHTML = '';
        faqDados.forEach((item, index) => {
            const accItem = document.createElement('div');
            accItem.className = 'accordion-item';
            accItem.innerHTML = `
                <button class="accordion-header" aria-expanded="false">
                    <span>${item.pergunta}</span>
                    <span class="icon">+</span>
                </button>
                <div class="accordion-body">
                    <p>${item.resposta}</p>
                </div>
            `;

            const headerBtn = accItem.querySelector('.accordion-header');
            headerBtn.addEventListener('click', () => {
                const isActive = accItem.classList.contains('active');
                document.querySelectorAll('.accordion-item').forEach(i => {
                    i.classList.remove('active');
                    i.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                });

                if (!isActive) {
                    accItem.classList.add('active');
                    headerBtn.setAttribute('aria-expanded', 'true');
                }
            });

            accordionContainer.appendChild(accItem);
        });
    }

    renderizarAccordion();
});
Projeto finalizado com excelência visual e técnica para o nicho Conscientização e Prevenção do Bullying Escolar. A estrutura é definitiva e otimizada para conversão.




Suas conversas de SEED não são usadas para aprimorar nossos modelos. O Gemini não é humano. Ele pode cometer erros. Por isso, cheque as respostas. Sua privacidade e o GeminiAbre em uma nova janela
Este Gem é compartilhado. As instruções podem mudar

Carregando index.html.
/* ==========================================================================
   VARIÁVEIS E CONFIGURAÇÃO GLOBAL
   ========================================================================== */
:root {
    --primary-color: #1e3a8a;       /* Azul Escuro Institucional */
    --primary-hover: #1d4ed8;
    --secondary-color: #0d9488;     /* Verde Tecla Confiança */
    --accent-color: #e11d48;        /* Vermelho Alerta/Ação */
    --accent-hover: #be123c;
    --bg-light: #f8fafc;
    --bg-white: #ffffff;
    --text-dark: #0f172a;
    --text-muted: #475569;
    --border-color: #e2e8f0;
    
    --radius-main: 16px;
    --radius-btn: 12px;
    --shadow-main: 0 10px 30px rgba(0, 0, 0, 0.1);
    --shadow-hover: 0 15px 35px rgba(0, 0, 0, 0.15);
    
    --font-heading: 'Poppins', sans-serif;
    --font-body: 'Inter', sans-serif;
    --font-base: 16px;
}

*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
    font-size: var(--font-base);
}

body {
    font-family: var(--font-body);
    color: var(--text-dark);
    background-color: var(--bg-light);
    line-height: 1.6;
    overflow-x: hidden;
}

.container {
    width: min(90%, 1200px);
    margin: 0 auto;
}

/* ==========================================================================
   BARRA DE ACESSIBILIDADE
   ========================================================================== */
.accessibility-bar {
    background-color: #0f172a;
    color: #ffffff;
    padding: 8px 0;
    font-size: 0.875rem;
}

.access-container {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
}

.access-buttons {
    display: flex;
    gap: 8px;
}

.access-buttons button {
    background: #334155;
    color: #fff;
    border: none;
    padding: 4px 10px;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease;
}

.access-buttons button:hover {
    background: #475569;
}

/* ==========================================================================
   HEADER PRINCIPAL
   ========================================================================== */
.main-header {
    background: var(--bg-white);
    border-bottom: 1px solid var(--border-color);
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0,0,0,0.03);
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 0;
}

.logo {
    font-family: var(--font-heading);
    font-size: clamp(1.2rem, 2vw, 1.5rem);
    color: var(--primary-color);
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 8px;
}

.nav-menu {
    display: flex;
    gap: clamp(12px, 2vw, 28px);
}

.nav-menu a {
    text-decoration: none;
    color: var(--text-muted);
    font-weight: 500;
    transition: color 0.2s ease;
}

.nav-menu a:hover {
    color: var(--primary-color);
}

/* ==========================================================================
   BOTÕES E TIPOGRAFIA FLUIDA
   ========================================================================== */
.btn {
    display: inline-block;
    padding: 12px 24px;
    border-radius: var(--radius-btn);
    font-family: var(--font-heading);
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    border: none;
    transition: all 0.25s ease;
    text-align: center;
}

.btn-primary {
    background-color: var(--primary-color);
    color: #ffffff;
}

.btn-primary:hover {
    background-color: var(--primary-hover);
    transform: translateY(-2px);
    box-shadow: var(--shadow-main);
}

.btn-accent {
    background-color: var(--accent-color);
    color: #ffffff;
}

.btn-accent:hover {
    background-color: var(--accent-hover);
    transform: translateY(-2px);
}

.btn-outline {
    background-color: transparent;
    color: var(--primary-color);
    border: 2px solid var(--primary-color);
}

.btn-outline:hover {
    background-color: var(--primary-color);
    color: #ffffff;
}

.btn-large {
    padding: 16px 32px;
    font-size: clamp(1rem, 1.5vw, 1.15rem);
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */
.hero-section {
    padding: clamp(40px, 8vw, 90px) 0;
    background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%);
}

.hero-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(clamp(300px, 45%, 100%), 1fr));
    gap: clamp(24px, 4vw, 48px);
    align-items: center;
}

.badge {
    display: inline-block;
    background-color: #dbeafe;
    color: var(--primary-color);
    font-weight: 700;
    font-size: 0.85rem;
    padding: 6px 14px;
    border-radius: 20px;
    margin-bottom: 16px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.hero-content h1 {
    font-family: var(--font-heading);
    font-size: clamp(2rem, 4vw, 3.2rem);
    line-height: 1.2;
    color: var(--text-dark);
    margin-bottom: 20px;
}

.highlight {
    color: var(--primary-color);
}

.hero-content p {
    font-size: clamp(1rem, 1.2vw, 1.2rem);
    color: var(--text-muted);
    margin-bottom: 32px;
}

.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 40px;
}

.hero-stats {
    display: flex;
    gap: clamp(16px, 3vw, 32px);
    border-top: 1px solid var(--border-color);
    padding-top: 24px;
}

.stat-item strong {
    display: block;
    font-size: clamp(1.5rem, 2.5vw, 2.2rem);
    color: var(--primary-color);
    font-family: var(--font-heading);
}

.stat-item span {
    font-size: 0.875rem;
    color: var(--text-muted);
}

.hero-card {
    background: var(--bg-white);
    padding: clamp(24px, 4vw, 36px);
    border-radius: var(--radius-main);
    box-shadow: var(--shadow-main);
    border: 1px solid var(--border-color);
}

.hero-card h3 {
    font-family: var(--font-heading);
    color: var(--accent-color);
    margin-bottom: 16px;
    font-size: 1.25rem;
}

.hero-card ul {
    list-style: none;
    margin-bottom: 24px;
}

.hero-card li {
    position: relative;
    padding-left: 24px;
    margin-bottom: 12px;
    color: var(--text-muted);
}

.hero-card li::before {
    content: "•";
    color: var(--accent-color);
    font-size: 1.5rem;
    position: absolute;
    left: 8px;
    top: -4px;
}

.card-footer {
    background-color: #fff1f2;
    padding: 12px;
    border-radius: 8px;
    text-align: center;
    font-weight: 600;
    color: var(--accent-color);
    font-size: 0.9rem;
}

/* ==========================================================================
   SEÇÃO DE ABAS
   ========================================================================== */
.tabs-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background-color: var(--bg-white);
}

.section-title {
    text-align: center;
    max-width: 700px;
    margin: 0 auto 48px auto;
}

.section-title h2 {
    font-family: var(--font-heading);
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    color: var(--text-dark);
    margin-bottom: 12px;
}

.section-title p {
    color: var(--text-muted);
    font-size: 1.1rem;
}

.tab-buttons {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 32px;
    flex-wrap: wrap;
}

.tab-btn {
    padding: 12px 28px;
    border: 2px solid var(--border-color);
    background: transparent;
    border-radius: 30px;
    font-family: var(--font-heading);
    font-weight: 600;
    color: var(--text-muted);
    cursor: pointer;
    transition: all 0.3s ease;
}

.tab-btn.active, .tab-btn:hover {
    background-color: var(--primary-color);
    color: #ffffff;
    border-color: var(--primary-color);
}

.tab-panel {
    display: none;
}

.tab-panel.active {
    display: block;
    animation: fadeIn 0.4s ease-in-out;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
}

.tab-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(clamp(280px, 45%, 100%), 1fr));
    gap: clamp(24px, 4vw, 40px);
    background: var(--bg-light);
    padding: clamp(24px, 4vw, 40px);
    border-radius: var(--radius-main);
    box-shadow: var(--shadow-main);
}

.check-list {
    list-style: none;
    margin-top: 16px;
}

.check-list li {
    padding-left: 28px;
    position: relative;
    margin-bottom: 10px;
    font-weight: 500;
}

.check-list li::before {
    content: "✓";
    position: absolute;
    left: 0;
    color: var(--secondary-color);
    font-weight: 800;
}

.tab-box-highlight {
    background: var(--primary-color);
    color: #ffffff;
    padding: 28px;
    border-radius: var(--radius-main);
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.tab-box-highlight h4 {
    font-family: var(--font-heading);
    font-size: 1.4rem;
    margin-bottom: 12px;
}

/* ==========================================================================
   CARROSSEL DE PILARES
   ========================================================================== */
.carousel-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background-color: var(--bg-light);
}

.carousel-container {
    position: relative;
    display: flex;
    align-items: center;
}

.carousel-track-wrapper {
    overflow: hidden;
    width: 100%;
    border-radius: var(--radius-main);
}

.carousel-track {
    display: flex;
    transition: transform 0.4s ease-in-out;
    gap: 24px;
}

.carousel-card {
    min-width: calc(100% - 0px);
    background: var(--bg-white);
    padding: 36px;
    border-radius: var(--radius-main);
    box-shadow: var(--shadow-main);
    border: 1px solid var(--border-color);
    box-sizing: border-box;
}

@media (min-width: 768px) {
    .carousel-card {
        min-width: calc(50% - 12px);
    }
}

@media (min-width: 1024px) {
    .carousel-card {
        min-width: calc(33.333% - 16px);
    }
}

.carousel-card .icon-box {
    font-size: 2.5rem;
    margin-bottom: 16px;
}

.carousel-card h3 {
    font-family: var(--font-heading);
    color: var(--primary-color);
    margin-bottom: 12px;
}

.carousel-nav {
    background: var(--bg-white);
    border: 1px solid var(--border-color);
    width: 44px;
    height: 44px;
    border-radius: 50%;
    cursor: pointer;
    box-shadow: var(--shadow-main);
    position: absolute;
    z-index: 10;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.carousel-nav:hover {
    background: var(--primary-color);
    color: #fff;
}

.carousel-nav.prev { left: -20px; }
.carousel-nav.next { right: -20px; }

.carousel-dots {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 24px;
}

.dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--border-color);
    cursor: pointer;
    transition: background 0.3s ease;
}

.dot.active {
    background: var(--primary-color);
    width: 28px;
    border-radius: 6px;
}

/* ==========================================================================
   DEPOIMENTOS
   ========================================================================== */
.testimonials-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background-color: var(--bg-white);
}

.testimonials-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(clamp(280px, 30%, 100%), 1fr));
    gap: clamp(20px, 3vw, 32px);
}

.testimonial-card {
    background: var(--bg-light);
    padding: 32px;
    border-radius: var(--radius-main);
    box-shadow: var(--shadow-main);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.quote {
    font-style: italic;
    color: var(--text-muted);
    margin-bottom: 24px;
}

.author-info strong {
    display: block;
    color: var(--primary-color);
    font-family: var(--font-heading);
}

.author-info span {
    font-size: 0.85rem;
    color: var(--text-muted);
}

/* ==========================================================================
   ACORDEÃO FAQ
   ========================================================================== */
.faq-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background: var(--bg-light);
}

.accordion-container {
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.accordion-item {
    background: var(--bg-white);
    border-radius: var(--radius-main);
    border: 1px solid var(--border-color);
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.03);
}

.accordion-header {
    width: 100%;
    padding: 20px 24px;
    background: none;
    border: none;
    text-align: left;
    font-family: var(--font-heading);
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--text-dark);
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.accordion-header span.icon {
    font-size: 1.4rem;
    transition: transform 0.3s ease;
}

.accordion-item.active .accordion-header span.icon {
    transform: rotate(45deg);
}

.accordion-body {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s cubic-bezier(0, 1, 0, 1), padding 0.3s ease;
    padding: 0 24px;
    color: var(--text-muted);
}

.accordion-item.active .accordion-body {
    max-height: 500px;
    padding: 0 24px 20px 24px;
    transition: max-height 0.3s ease-in-out, padding 0.3s ease;
}

/* ==========================================================================
   CTA FINAL E RODAPÉ
   ========================================================================== */
.cta-section {
    padding: clamp(50px, 8vw, 90px) 0;
    background: var(--primary-color);
    color: #ffffff;
}

.cta-box {
    text-align: center;
    max-width: 800px;
}

.cta-box h2 {
    font-family: var(--font-heading);
    font-size: clamp(2rem, 3.5vw, 2.8rem);
    margin-bottom: 16px;
}

.cta-box p {
    font-size: 1.15rem;
    margin-bottom: 32px;
    opacity: 0.9;
}

.cta-form {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 16px;
    margin-bottom: 20px;
}

.cta-form input, .cta-form select {
    padding: 16px;
    border-radius: var(--radius-btn);
    border: none;
    font-size: 1rem;
    width: 100%;
}

.cta-guarantee {
    font-size: 0.85rem;
    opacity: 0.8;
}

.main-footer {
    background: #0f172a;
    color: #94a3b8;
    padding: 60px 0 20px 0;
    font-size: 0.9rem;
}

.footer-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 40px;
    margin-bottom: 40px;
}

.footer-logo {
    color: #ffffff;
    margin-bottom: 16px;
}

.main-footer h4 {
    color: #ffffff;
    font-family: var(--font-heading);
    margin-bottom: 16px;
}

.main-footer ul {
    list-style: none;
}

.main-footer ul li {
    margin-bottom: 8px;
}

.main-footer a {
    color: #94a3b8;
    text-decoration: none;
    transition: color 0.2s;
}

.main-footer a:hover {
    color: #ffffff;
}

.footer-bottom {
    border-top: 1px solid #1e293b;
    padding-top: 20px;
    text-align: center;
    font-size: 0.8rem;
}

/* ==========================================================================
   BLINDAGEM DO MODO DE ALTO CONTRASTE (SELETOR EXATO REQUISITADO)
   ========================================================================== */
body.high-contrast, body.high-contrast *:not(i):not(.icon) {
    background-color: #000 !important;
    color: #fff !important;
    border: 1px solid #ff0 !important;
    background-image: none !important;
    box-shadow: none !important;
    text-shadow: none !important;
}body.high-contrast a, body.high-contrast button {
    color: #ff0 !important;
    text-decoration: underline !important;
    font-weight: bold !important;
}

/* Responsividade Menu */
@media (max-width: 768px) {
    .nav-menu {
        display: none; /* Simplificação mobile */
    }
}
style.css
Zoom do item diminuído.