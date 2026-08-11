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