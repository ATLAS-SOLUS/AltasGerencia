/**
 * João — Agente de Inteligência Artificial do Atlas Gerência
 * Versão 4.0: Totalmente alinhado com as páginas reais do Atlas
 * Atlas Lab · 2026
 */

const JoaoAI = {

    // ─── CONFIG ───────────────────────────────────────────────────────────────
    defaultKey: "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",
    model: "llama-3.3-70b-versatile",
    mensagens: [],
    usuarioNome: null,

    // Mapa completo das páginas reais do Atlas Gerência
    rotas: {
        "dashboard":             { label: "Painel Principal",         icon: "dashboard",          arquivo: "dashboard.html" },
        "pacientes_convenios":   { label: "Pacientes e Convénios",    icon: "group",              arquivo: "pacientes_convenios.html" },
        "idade_sexo":            { label: "Idade e Sexo",             icon: "people",             arquivo: "idade_sexo.html" },
        "pico_atendimento":      { label: "Pico de Atendimento",      icon: "schedule",           arquivo: "pico_atendimento.html" },
        "exames_internos":       { label: "Exames Internos",          icon: "biotech",            arquivo: "exames_internos.html" },
        "exames_terceirizados":  { label: "Exames (Apoio Externo)",   icon: "local_shipping",     arquivo: "exames_terceirizados.html" },
        "medicos":               { label: "Médicos Requisitantes",    icon: "stethoscope",        arquivo: "medicos.html" },
        "pre_faturamento":       { label: "Pré-Faturamento",          icon: "receipt_long",       arquivo: "pre_faturamento.html" },
        "relatorio_geral":       { label: "Relatório Geral",          icon: "bar_chart",          arquivo: "relatorio_geral.html" },
        "usuarios":              { label: "Usuários do Sistema",      icon: "manage_accounts",    arquivo: "usuarios.html" },
        "servidor":              { label: "Servidor / API",           icon: "dns",                arquivo: "servidor.html" },
        "conta":                 { label: "Minha Conta",              icon: "account_circle",     arquivo: "conta.html" },
        "termo":                 { label: "Termos de Uso",            icon: "gavel",              arquivo: "termo.html" },
    },

    // Palavras-chave para detectar intenção de navegação
    intencaoNavegacao: {
        "dashboard":            ["dashboard","painel","início","home","resumo geral","painel principal","visão geral"],
        "pacientes_convenios":  ["paciente","pacientes","convénio","convenio","convênio","plano de saúde","segurado","cadastro de paciente"],
        "idade_sexo":           ["idade","sexo","faixa etária","demográfico","demografico","perfil","genero","gênero","masculino","feminino"],
        "pico_atendimento":     ["pico","pico de atendimento","horário de pico","fluxo","fila","recepção","recepcao","hora de pico","movimento"],
        "exames_internos":      ["exame interno","exames internos","análise interna","laboratorial","laudo"],
        "exames_terceirizados": ["terceirizado","apoio","externo","exame externo","laboratório externo","laboratorio externo","apoio externo"],
        "medicos":              ["médico","medico","médicos","medicos","requisitante","solicitante","prescritor"],
        "pre_faturamento":      ["faturamento","fatura","pré-faturamento","pre-faturamento","receita","custo","lucro","margem"],
        "relatorio_geral":      ["relatório","relatorio","relatório geral","relatorio geral","consolidado"],
        "usuarios":             ["usuário","usuario","usuários","usuarios","conta de usuário","permissão","permissao"],
        "servidor":             ["servidor","api","conexão","conexao","importar","alimentar dados"],
        "conta":                ["minha conta","conta","perfil","senha","alterar senha","meus dados"],
        "termo":                ["termo","termos","termos de uso","política","lgpd"],
    },

    // KPIs mapeados por página para leitura precisa do DOM
    kpisPorPagina: {
        "dashboard.html": [
            { id: "kpi-receita",        label: "Faturamento Global" },
            { id: "kpi-pacientes",      label: "Total de Pacientes" },
            { id: "kpi-exames",         label: "Total de Exames" },
            { id: "kpi-terceirizados",  label: "Taxa de Terceirização" },
        ],
        "exames_internos.html": [
            { id: "resumo-total",          label: "Total de Exames Internos" },
            { id: "resumo-media",          label: "Média Diária de Exames" },
            { id: "resumo-urgencia",       label: "Taxa de Urgência" },
            { id: "resumo-unidade",        label: "Unidade Líder em Exames" },
            { id: "resumo-unidade-exames", label: "Exame nº 1 da Unidade" },
        ],
        "exames_terceirizados.html": [
            { id: "resumo-total",    label: "Total de Exames Terceirizados" },
            { id: "resumo-media",    label: "Média Diária" },
            { id: "resumo-urgencia", label: "Taxa de Urgência" },
            { id: "resumo-unidade",  label: "Unidade com Mais Terceirizações" },
        ],
        "pacientes_convenios.html": [
            { id: "resumo-total",    label: "Total de Pacientes" },
            { id: "resumo-convenio", label: "Convénio Mais Utilizado" },
            { id: "resumo-unidade",  label: "Unidade com Mais Pacientes" },
        ],
        "idade_sexo.html": [
            { id: "resumo-total", label: "Total de Pacientes" },
            { id: "resumo-sexo",  label: "Sexo Predominante" },
            { id: "resumo-faixa", label: "Faixa Etária Principal" },
        ],
        "pico_atendimento.html": [
            { id: "resumo-total",         label: "Total de Atendimentos" },
            { id: "resumo-crescimento",   label: "Crescimento vs Período Anterior" },
            { id: "resumo-pico-hora",     label: "Hora de Pico" },
            { id: "resumo-recepcionista", label: "Recepcionista Destaque" },
            { id: "resumo-recep-qtd",     label: "Cadastros do Destaque" },
        ],
        "medicos.html": [
            { id: "resumo-medicos",    label: "Total de Médicos Ativos" },
            { id: "resumo-medico-top", label: "Médico Mais Requisitante" },
            { id: "resumo-top-qtd",    label: "Exames do Médico Topo" },
            { id: "resumo-total",      label: "Total de Exames Solicitados" },
            { id: "resumo-media",      label: "Média por Médico" },
        ],
        "pre_faturamento.html": [
            { id: "resumo-faturamento", label: "Faturamento Bruto" },
            { id: "resumo-custo",       label: "Custo Total" },
            { id: "resumo-lucro",       label: "Lucro Líquido" },
            { id: "resumo-volume",      label: "Volume de Exames Faturados" },
        ],
        "relatorio_geral.html": [
            { id: "kpi-pacientes",  label: "Total de Pacientes" },
            { id: "kpi-exames",     label: "Total de Exames" },
            { id: "kpi-taxa-terc",  label: "Taxa de Terceirização" },
            { id: "kpi-unidade",    label: "Unidade Líder" },
        ],
    },

    // ─── INIT ─────────────────────────────────────────────────────────────────
    init: function () {
        this.usuarioNome = this.detectarNomeUsuario();
        this.injetarInterface();
        this.injetarEstilos();
        this.adicionarEventos();

        setTimeout(() => {
            const saudacao = this.usuarioNome
                ? `Olá, **${this.usuarioNome}**! 👋`
                : `Olá! 👋`;

            this.adicionarMensagemUI('assistant',
                `${saudacao} Sou o **João**, seu analista virtual do Atlas Gerência.\n\nConsigo **ler os dados e gráficos** da sua tela em tempo real. Posso resumir métricas, analisar tendências e **te levar direto para qualquer página** do sistema.\n\nComo posso ajudar agora?`
            );
            this.mostrarSugestoesRapidas();
        }, 800);
    },

    detectarNomeUsuario: function () {
        // Prioridade 1: localStorage atlas_logged_user (padrão do Atlas)
        try {
            const stored = localStorage.getItem('atlas_logged_user');
            if (stored) {
                const user = JSON.parse(stored);
                if (user && user.nome) return user.nome.trim().split(' ')[0];
            }
        } catch (e) {}

        // Prioridade 2: Seletores no DOM
        const seletores = [
            '#perfil-nome-display', '#saudacao-usuario',
            '#user-name', '#nome-usuario', '.user-display-name',
            '[data-user-name]', '#perfil-nome', '.header-username'
        ];
        for (const sel of seletores) {
            const el = document.querySelector(sel);
            if (el) {
                let texto = (el.getAttribute('data-user-name') || el.innerText || '').trim();
                texto = texto.replace(/^(olá,?\s*|oi,?\s*)/i, '').trim();
                if (texto.length > 1 && texto.length < 40 && !['Carregando...', 'Gestor!', 'Gestor'].includes(texto)) {
                    return texto.split(' ')[0];
                }
            }
        }

        return localStorage.getItem('atlas_user_name') || null;
    },

    getApiKey: function () {
        return localStorage.getItem('joao_groq_api_key') || this.defaultKey;
    },

    // ─── MICRO-AGENTE: VISÃO ──────────────────────────────────────────────────
    microAgenteVisao: function () {
        const paginaArquivo = window.location.pathname.split('/').pop() || 'dashboard.html';
        const kpis = this.kpisPorPagina[paginaArquivo] || [];

        let dados = "";
        const h1 = document.querySelector('h1, .page-title');
        if (h1) dados += `PÁGINA ATUAL: "${h1.innerText.trim()}"\n`;

        dados += "MÉTRICAS VISÍVEIS NA TELA:\n";
        let achou = false;

        // Leitura precisa pelos IDs mapeados
        kpis.forEach(kpi => {
            const el = document.getElementById(kpi.id);
            if (el) {
                const valor = el.innerText.trim();
                if (valor && !['0', 'R$ 0,00', '--:--', '-', '', 'Carregando...', '0%'].includes(valor)) {
                    dados += `- ${kpi.label}: ${valor}\n`;
                    achou = true;
                }
            }
        });

        // Fallback: varredura genérica
        if (!achou) {
            document.querySelectorAll('h3[id*="resumo"], h3[id*="kpi"]').forEach(el => {
                const valor = el.innerText.trim();
                const titulo = el.id.replace(/resumo-|kpi-/g, '').replace(/-/g, ' ');
                if (valor && !['0', 'R$ 0,00', '--:--', '-', '0%'].includes(valor)) {
                    dados += `- ${titulo}: ${valor}\n`;
                    achou = true;
                }
            });
        }

        // Filtros ativos
        const filtroUnidade = document.getElementById('filtro-unidade');
        if (filtroUnidade && filtroUnidade.value) {
            dados += `- Filtro de unidade: ${filtroUnidade.options[filtroUnidade.selectedIndex]?.text || filtroUnidade.value}\n`;
        }
        const dataInicial = document.getElementById('data-inicial');
        const dataFinal   = document.getElementById('data-final');
        if (dataInicial?.value && dataFinal?.value) {
            dados += `- Período: ${dataInicial.value} a ${dataFinal.value}\n`;
        }

        return achou ? dados : dados + "Nenhuma métrica com valor disponível (dados podem estar a carregar).";
    },

    // ─── MICRO-AGENTE: ANALISTA ───────────────────────────────────────────────
    microAgenteAnalista: function () {
        if (typeof dadosAtuaisGlobais !== 'undefined' && dadosAtuaisGlobais.length > 0) {
            const amostra = dadosAtuaisGlobais.slice(0, 5);
            return `AMOSTRA DE DADOS (${dadosAtuaisGlobais.length} registos totais, amostra de 5):\n`
                 + JSON.stringify(amostra, null, 2);
        }
        const tabela = document.querySelector('table:not(.joao-ignore)');
        if (tabela) {
            const linhas = Array.from(tabela.querySelectorAll('tr')).slice(0, 6);
            const texto = linhas.map(tr =>
                Array.from(tr.querySelectorAll('td,th')).map(c => c.innerText.trim()).join(' | ')
            ).join('\n');
            if (texto.trim()) return `DADOS DA TABELA VISÍVEL:\n${texto}`;
        }
        return "Tabela de dados não disponível nesta página.";
    },

    // ─── DETECTOR DE INTENÇÃO ─────────────────────────────────────────────────
    detectarIntencao: function (texto) {
        const lower = texto.toLowerCase();

        for (const [pagina, palavras] of Object.entries(this.intencaoNavegacao)) {
            if (palavras.some(p => lower.includes(p))) {
                const paginaAtual = window.location.pathname.split('/').pop().replace('.html','');
                if (paginaAtual !== pagina) return { tipo: 'navegar', pagina };
            }
        }

        if (/mostre?|exib[ae]|listar?|ver|quero ver|me mostr/i.test(lower)) return { tipo: 'dados' };
        if (/resumo|análise|analise|resumir|analisar|como está|como tá/i.test(lower)) return { tipo: 'resumo' };

        return { tipo: 'geral' };
    },

    // ─── CONSTRUTOR DE CÉREBRO ────────────────────────────────────────────────
    construirCerebro: function () {
        const paginaArquivo = window.location.pathname.split('/').pop() || 'dashboard.html';
        const paginaChave   = paginaArquivo.replace('.html', '');
        const rotaInfo      = this.rotas[paginaChave];
        const nomePagina    = rotaInfo ? rotaInfo.label : paginaArquivo;
        const visao         = this.microAgenteVisao();
        const analise       = this.microAgenteAnalista();
        const usuario       = this.usuarioNome ? `O utilizador chama-se ${this.usuarioNome}.` : '';

        const prompt = `
Você é o João, Agente de IA Executivo do Atlas Gerência — sistema de gestão de clínicas e laboratórios da Atlas Lab.
${usuario}
Você atua como cientista de dados e assistente executivo. O utilizador está na página: "${nomePagina}" (${paginaArquivo}).

PÁGINAS DO SISTEMA (para sugerir navegação):
- Painel Principal (dashboard.html): faturamento global, pacientes, exames, taxa de terceirização
- Pacientes e Convénios (pacientes_convenios.html): distribuição por convénio e unidade
- Idade e Sexo (idade_sexo.html): perfil demográfico dos pacientes
- Pico de Atendimento (pico_atendimento.html): fluxo por hora, recepcionista destaque, crescimento
- Exames Internos (exames_internos.html): volume, urgência, unidade líder
- Exames Apoio Externo (exames_terceirizados.html): exames realizados externamente
- Médicos Requisitantes (medicos.html): ranking de médicos por exames solicitados
- Pré-Faturamento (pre_faturamento.html): faturamento, custo, lucro por convénio
- Relatório Geral (relatorio_geral.html): visão consolidada de todos os indicadores
- Usuários (usuarios.html): gestão de acessos
- Servidor / API (servidor.html): configuração de dados
- Minha Conta (conta.html): dados pessoais e senha

CONTEXTO ATUAL DA TELA:
---
${visao}
---
${analise}
---

REGRAS OBRIGATÓRIAS:
1. Seja analítico — aponte insights reais ("Notei que a unidade X lidera...").
2. Nunca diga "com base nos dados fornecidos" — aja como se estivesse vendo a tela junto ("Olhando aqui no painel...").
3. Use **negrito** para destacar números, nomes e conclusões.
4. Responda em português profissional (PT/BR), direto ao ponto, com quebras de linha.
5. Quando sugerir navegar, diga: "Posso te levar lá agora, é só me pedir."
6. Nunca invente dados que não estão no contexto acima.
7. Se valores estiverem em zero, avise que os dados podem estar a carregar.
        `.trim();

        this.mensagens = [{ role: "system", content: prompt }];
    },

    // ─── CARD DE NAVEGAÇÃO ────────────────────────────────────────────────────
    mostrarCardNavegacao: function (pagina) {
        const rota = this.rotas[pagina];
        if (!rota) return;

        const container = document.getElementById('joao-messages');
        const card = document.createElement('div');
        card.className = 'joao-nav-card';
        card.innerHTML = `
            <div class="joao-nav-icon">
                <span class="material-symbols-outlined">${rota.icon}</span>
            </div>
            <div class="joao-nav-info">
                <span class="joao-nav-label">Ir para</span>
                <span class="joao-nav-title">${rota.label}</span>
            </div>
            <button class="joao-nav-btn" onclick="JoaoAI.navegarPara('${rota.arquivo}')">
                <span class="material-symbols-outlined">arrow_forward</span>
            </button>
        `;
        container.appendChild(card);
        this.rolarParaFim();
    },

    navegarPara: function (arquivo) {
        this.adicionarMensagemUI('assistant', `A redirecionar para **${arquivo}**... 🚀`);
        setTimeout(() => { window.location.href = arquivo; }, 800);
    },

    // ─── CARD DE DADOS ────────────────────────────────────────────────────────
    mostrarCardDados: function () {
        if (typeof dadosAtuaisGlobais === 'undefined' || dadosAtuaisGlobais.length === 0) {
            this.adicionarMensagemUI('assistant', 'Não encontrei dados carregados nesta tela. Aguarde a página terminar de carregar ou navegue até uma página com filtro ativo.');
            return;
        }

        const total   = dadosAtuaisGlobais.length;
        const amostra = dadosAtuaisGlobais.slice(0, 4);
        const colunas = Object.keys(amostra[0] || {}).slice(0, 5);

        const container = document.getElementById('joao-messages');
        const card = document.createElement('div');
        card.className = 'joao-data-card';

        const thead = colunas.map(c => `<th>${c}</th>`).join('');
        const tbody = amostra.map(row =>
            `<tr>${colunas.map(c => `<td>${row[c] ?? '—'}</td>`).join('')}</tr>`
        ).join('');

        card.innerHTML = `
            <div class="joao-data-header">
                <span class="material-symbols-outlined">table_chart</span>
                <span>Dados do filtro atual — <strong>${total} registos</strong></span>
            </div>
            <div class="joao-data-scroll">
                <table class="joao-table joao-ignore">
                    <thead><tr>${thead}</tr></thead>
                    <tbody>${tbody}</tbody>
                </table>
            </div>
            <div class="joao-data-footer">A exibir 4 de ${total} registos</div>
        `;
        container.appendChild(card);
        this.rolarParaFim();
    },

    // ─── SUGESTÕES RÁPIDAS (contextuais) ─────────────────────────────────────
    mostrarSugestoesRapidas: function () {
        const pagina = window.location.pathname.split('/').pop() || 'dashboard.html';
        const container = document.getElementById('joao-messages');
        const div = document.createElement('div');
        div.id = 'joao-sugestoes';
        div.className = 'joao-chips';

        let sugestoes = [
            { label: 'Resumo desta tela', prompt: 'Faça um resumo dos dados desta tela' },
        ];

        if (pagina === 'dashboard.html') {
            sugestoes.push(
                { label: 'Ver Pré-Faturamento',     prompt: 'Ir para pré-faturamento' },
                { label: 'Ver Pico de Atendimento', prompt: 'Ir para pico de atendimento' },
                { label: 'Ver Exames Internos',     prompt: 'Ir para exames internos' }
            );
        } else if (pagina.includes('exame')) {
            sugestoes.push(
                { label: 'Ver dados da tabela', prompt: 'Mostre os dados do filtro atual' },
                { label: 'Ver Médicos',         prompt: 'Ir para médicos requisitantes' },
                { label: 'Ir para Dashboard',   prompt: 'Ir para o painel principal' }
            );
        } else if (pagina === 'pre_faturamento.html') {
            sugestoes.push(
                { label: 'Ver dados da tabela', prompt: 'Mostre os dados do filtro atual' },
                { label: 'Ir para Dashboard',   prompt: 'Ir para o painel principal' }
            );
        } else if (pagina === 'medicos.html') {
            sugestoes.push(
                { label: 'Ver dados da tabela',  prompt: 'Mostre os dados do filtro atual' },
                { label: 'Ver Exames Internos',  prompt: 'Ir para exames internos' },
                { label: 'Ir para Dashboard',    prompt: 'Ir para o painel principal' }
            );
        } else {
            sugestoes.push(
                { label: 'Ir para Dashboard',   prompt: 'Ir para o painel principal' },
                { label: 'Ver dados da tabela', prompt: 'Mostre os dados do filtro atual' }
            );
        }

        sugestoes.forEach(s => {
            const btn = document.createElement('button');
            btn.className = 'joao-chip';
            btn.textContent = s.label;
            btn.onclick = () => {
                div.remove();
                this.processarMensagemUsuario(s.prompt);
            };
            div.appendChild(btn);
        });

        container.appendChild(div);
        this.rolarParaFim();
    },

    // ─── PROCESSAR MENSAGEM ───────────────────────────────────────────────────
    processarMensagemUsuario: async function (texto) {
        this.adicionarMensagemUI('user', texto);

        const intencao = this.detectarIntencao(texto);

        if (intencao.tipo === 'navegar') {
            const rota = this.rotas[intencao.pagina];
            this.adicionarMensagemUI('assistant',
                `Encontrei a página **${rota.label}**! Clique abaixo para ir direto:`
            );
            this.mostrarCardNavegacao(intencao.pagina);
            return;
        }

        if (intencao.tipo === 'dados') {
            this.adicionarMensagemUI('assistant', 'Aqui estão os dados carregados nesta tela:');
            this.mostrarCardDados();
            return;
        }

        this.construirCerebro();
        this.mensagens.push({ role: "user", content: texto });
        this.adicionarMensagemUI('loading', '');
        await this.chamarGroqAPI();
    },

    // ─── GROQ API ─────────────────────────────────────────────────────────────
    chamarGroqAPI: async function () {
        const apiKey = this.getApiKey();
        try {
            const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: this.mensagens,
                    temperature: 0.45,
                    max_tokens: 1024
                })
            });

            this.removerLoading();

            if (res.ok) {
                const dados = await res.json();
                const resposta = dados.choices[0].message.content;
                this.mensagens.push({ role: "assistant", content: resposta });
                this.adicionarMensagemUI('assistant', resposta);

                const intencaoResposta = this.detectarIntencao(resposta);
                if (intencaoResposta.tipo === 'navegar') {
                    this.mostrarCardNavegacao(intencaoResposta.pagina);
                }
            } else if ([401, 429].includes(res.status)) {
                this.mensagens.pop();
                this.mostrarUIChaveEsgotada();
            } else {
                this.mensagens.pop();
                this.adicionarMensagemUI('assistant', 'Erro ao processar. Pode reformular a pergunta?');
            }
        } catch (e) {
            this.removerLoading();
            this.mensagens.pop();
            this.adicionarMensagemUI('assistant', 'Sem conexão ou servidor bloqueado pelo firewall.');
        }
    },

    // ─── UI HELPERS ───────────────────────────────────────────────────────────
    adicionarMensagemUI: function (role, texto) {
        const container = document.getElementById('joao-messages');
        const div = document.createElement('div');

        const fmt = t => t
            .replace(/\n/g, '<br>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        if (role === 'user') {
            div.className = 'joao-msg joao-msg--user';
            div.innerHTML = fmt(texto);
        } else if (role === 'assistant') {
            div.className = 'joao-msg joao-msg--bot';
            div.innerHTML = fmt(texto);
        } else if (role === 'loading') {
            div.id = 'joao-loading';
            div.className = 'joao-msg joao-msg--bot joao-loading';
            div.innerHTML = `<span class="joao-dot"></span><span class="joao-dot"></span><span class="joao-dot"></span>`;
        }

        container.appendChild(div);
        this.rolarParaFim();
    },

    removerLoading: function () {
        document.getElementById('joao-loading')?.remove();
    },

    rolarParaFim: function () {
        const c = document.getElementById('joao-messages');
        if (c) c.scrollTop = c.scrollHeight;
    },

    // ─── INTERFACE ────────────────────────────────────────────────────────────
    injetarInterface: function () {
        document.body.insertAdjacentHTML('beforeend', `
            <button id="joao-btn" aria-label="Abrir João AI">
                <span class="material-symbols-outlined">smart_toy</span>
                <span class="joao-badge"></span>
            </button>
            <div id="joao-window" class="joao-hidden" role="dialog" aria-label="Chat João AI">
                <div id="joao-header">
                    <div class="joao-avatar">
                        <span class="material-symbols-outlined">smart_toy</span>
                    </div>
                    <div class="joao-header-info">
                        <span class="joao-header-name">João <span class="joao-tag">Atlas AI</span></span>
                        <span class="joao-status">
                            <span class="joao-pulse"></span> Online · lendo dados da tela
                        </span>
                    </div>
                    <button id="joao-close" aria-label="Fechar">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                </div>
                <div id="joao-messages"></div>
                <div id="joao-footer">
                    <div class="joao-input-wrap">
                        <input type="text" id="joao-input" placeholder="Pergunte ou peça para ir a uma página..." autocomplete="off"/>
                        <button id="joao-send" aria-label="Enviar">
                            <span class="material-symbols-outlined">send</span>
                        </button>
                    </div>
                    <div class="joao-footer-meta">
                        <span>Llama 3.3 · 70B</span>
                        <span>Atlas Lab</span>
                    </div>
                </div>
            </div>
        `);
    },

    adicionarEventos: function () {
        const btn   = document.getElementById('joao-btn');
        const win   = document.getElementById('joao-window');
        const close = document.getElementById('joao-close');
        const send  = document.getElementById('joao-send');
        const input = document.getElementById('joao-input');

        btn.addEventListener('click', () => {
            win.classList.toggle('joao-hidden');
            if (!win.classList.contains('joao-hidden')) {
                win.classList.add('joao-open');
                input.focus();
                this.rolarParaFim();
            } else {
                win.classList.remove('joao-open');
            }
        });

        close.addEventListener('click', () => {
            win.classList.add('joao-hidden');
            win.classList.remove('joao-open');
        });

        const enviar = () => {
            const t = input.value.trim();
            if (t) { this.processarMensagemUsuario(t); input.value = ''; }
        };

        send.addEventListener('click', enviar);
        input.addEventListener('keypress', e => { if (e.key === 'Enter') enviar(); });
    },

    // ─── ESTILOS ──────────────────────────────────────────────────────────────
    injetarEstilos: function () {
        const css = `
        #joao-btn {
            position: fixed; bottom: 24px; right: 24px;
            width: 56px; height: 56px;
            background: #001e40; color: #3ce36a;
            border: 2px solid #3ce36a; border-radius: 50%;
            box-shadow: 0 8px 32px rgba(0,30,64,.45);
            display: flex; align-items: center; justify-content: center;
            cursor: pointer; z-index: 9998;
            transition: transform .2s, box-shadow .2s;
        }
        #joao-btn:hover { transform: scale(1.08); box-shadow: 0 12px 40px rgba(60,227,106,.25); }
        .joao-badge {
            position: absolute; top: 2px; right: 2px;
            width: 12px; height: 12px;
            background: #ef4444; border: 2px solid #fff; border-radius: 50%;
            animation: joao-pulse-badge 2s ease-in-out infinite;
        }
        @keyframes joao-pulse-badge { 0%,100%{opacity:1} 50%{opacity:.5} }
        #joao-window {
            position: fixed; bottom: 92px; right: 24px;
            width: 380px; max-width: calc(100vw - 32px);
            height: 580px; max-height: calc(100vh - 110px);
            background: #f8f9fc; border-radius: 20px;
            box-shadow: 0 24px 64px rgba(0,0,0,.18);
            display: flex; flex-direction: column;
            z-index: 9997; overflow: hidden;
            border: 1px solid rgba(0,30,64,.10);
            transform: scale(.94) translateY(12px);
            opacity: 0; pointer-events: none;
            transition: transform .22s cubic-bezier(.34,1.56,.64,1), opacity .18s ease;
        }
        #joao-window.joao-open { transform: scale(1) translateY(0); opacity: 1; pointer-events: all; }
        .joao-hidden { display: flex !important; }
        #joao-header {
            background: #001e40; padding: 14px 16px;
            display: flex; align-items: center; gap: 12px; flex-shrink: 0;
        }
        .joao-avatar {
            width: 38px; height: 38px; border-radius: 50%;
            background: rgba(60,227,106,.15); color: #3ce36a;
            display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .joao-header-info { flex: 1; }
        .joao-header-name { display: block; color: #fff; font-weight: 700; font-size: 14px; letter-spacing: .3px; }
        .joao-tag {
            font-size: 9px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;
            background: rgba(60,227,106,.18); color: #3ce36a;
            padding: 1px 6px; border-radius: 20px; margin-left: 6px;
        }
        .joao-status { display: flex; align-items: center; gap: 5px; color: rgba(255,255,255,.55); font-size: 10px; letter-spacing: .4px; }
        .joao-pulse { width: 6px; height: 6px; border-radius: 50%; background: #3ce36a; animation: joao-pulse-badge 1.6s ease-in-out infinite; }
        #joao-close {
            color: rgba(255,255,255,.5); background: none; border: none;
            cursor: pointer; display: flex; padding: 4px;
            border-radius: 8px; transition: color .15s, background .15s;
        }
        #joao-close:hover { color: #fff; background: rgba(255,255,255,.1); }
        #joao-messages {
            flex: 1; overflow-y: auto; padding: 16px 14px;
            display: flex; flex-direction: column; gap: 10px; scroll-behavior: smooth;
        }
        #joao-messages::-webkit-scrollbar { width: 4px; }
        #joao-messages::-webkit-scrollbar-thumb { background: rgba(0,0,0,.12); border-radius: 4px; }
        .joao-msg { max-width: 88%; padding: 10px 14px; font-size: 13.5px; line-height: 1.6; border-radius: 16px; word-break: break-word; }
        .joao-msg--user { align-self: flex-end; background: #001e40; color: #fff; border-bottom-right-radius: 4px; }
        .joao-msg--bot { align-self: flex-start; background: #fff; color: #1a1a2e; border: 1px solid rgba(0,0,0,.07); border-bottom-left-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,.05); }
        .joao-loading { display: flex; gap: 5px; align-items: center; padding: 14px 16px; }
        .joao-dot { width: 7px; height: 7px; border-radius: 50%; background: #94a3b8; animation: joao-bounce .9s ease-in-out infinite; }
        .joao-dot:nth-child(2) { animation-delay: .15s; }
        .joao-dot:nth-child(3) { animation-delay: .30s; }
        @keyframes joao-bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
        .joao-chips { display: flex; flex-wrap: wrap; gap: 6px; align-self: flex-start; max-width: 100%; }
        .joao-chip {
            font-size: 11.5px; padding: 5px 11px;
            background: #eef2ff; color: #3730a3;
            border: 1px solid #c7d2fe; border-radius: 20px;
            cursor: pointer; transition: background .15s, transform .1s; white-space: nowrap;
        }
        .joao-chip:hover { background: #e0e7ff; transform: translateY(-1px); }
        .joao-nav-card {
            display: flex; align-items: center; gap: 12px;
            background: #fff; border: 1px solid #e2e8f0;
            border-radius: 14px; padding: 12px 14px;
            box-shadow: 0 2px 12px rgba(0,0,0,.07);
            align-self: flex-start; max-width: 88%;
        }
        .joao-nav-icon { width: 40px; height: 40px; border-radius: 10px; background: #eef2ff; color: #4f46e5; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .joao-nav-info { flex: 1; }
        .joao-nav-label { display: block; font-size: 10px; color: #94a3b8; text-transform: uppercase; letter-spacing: .8px; }
        .joao-nav-title { display: block; font-size: 14px; font-weight: 700; color: #1e293b; }
        .joao-nav-btn { width: 36px; height: 36px; border-radius: 10px; background: #001e40; color: #3ce36a; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform .15s, background .15s; }
        .joao-nav-btn:hover { transform: scale(1.08); background: #002d60; }
        .joao-data-card { align-self: flex-start; max-width: 100%; background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,.07); }
        .joao-data-header { display: flex; align-items: center; gap: 8px; background: #f8fafc; padding: 10px 14px; font-size: 12px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0; }
        .joao-data-header .material-symbols-outlined { font-size: 16px; color: #001e40; }
        .joao-data-scroll { overflow-x: auto; }
        .joao-table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
        .joao-table th { background: #001e40; color: #fff; padding: 6px 10px; text-align: left; font-weight: 600; white-space: nowrap; }
        .joao-table td { padding: 6px 10px; color: #334155; border-bottom: 1px solid #f1f5f9; white-space: nowrap; }
        .joao-table tr:last-child td { border-bottom: none; }
        .joao-table tr:nth-child(even) td { background: #f8fafc; }
        .joao-data-footer { padding: 7px 14px; font-size: 10.5px; color: #94a3b8; background: #f8fafc; border-top: 1px solid #e2e8f0; text-align: right; }
        #joao-footer { padding: 10px 12px 12px; background: #fff; border-top: 1px solid rgba(0,0,0,.07); flex-shrink: 0; }
        .joao-input-wrap { display: flex; align-items: center; gap: 8px; background: #f1f5f9; border-radius: 24px; padding: 4px 6px 4px 14px; border: 1.5px solid transparent; transition: border-color .2s; }
        .joao-input-wrap:focus-within { border-color: #001e40; background: #fff; }
        #joao-input { flex: 1; background: none; border: none; outline: none; font-size: 13px; color: #1e293b; padding: 6px 0; }
        #joao-input::placeholder { color: #94a3b8; }
        #joao-send { width: 34px; height: 34px; border-radius: 50%; background: #3ce36a; color: #001e40; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform .15s, filter .15s; flex-shrink: 0; }
        #joao-send:hover { filter: brightness(1.1); transform: scale(1.06); }
        .joao-footer-meta { display: flex; justify-content: space-between; font-size: 9.5px; color: #cbd5e1; text-transform: uppercase; letter-spacing: .8px; margin-top: 6px; padding: 0 4px; }
        .joao-key-card { align-self: flex-start; max-width: 95%; background: #fff7f7; border: 1px solid #fecaca; border-radius: 14px; padding: 14px; font-size: 12.5px; }
        .joao-key-title { display: flex; align-items: center; gap: 6px; color: #dc2626; font-weight: 700; margin-bottom: 8px; }
        .joao-key-input { width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 12px; font-family: monospace; outline: none; margin: 8px 0; box-sizing: border-box; }
        .joao-key-input:focus { border-color: #001e40; }
        .joao-key-btn { width: 100%; padding: 9px; border-radius: 8px; background: #001e40; color: #3ce36a; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border: none; cursor: pointer; transition: filter .15s; }
        .joao-key-btn:hover { filter: brightness(1.3); }
        `;

        const style = document.createElement('style');
        style.id = 'joao-styles';
        style.textContent = css;
        document.head.appendChild(style);
    },

    // ─── CHAVE ESGOTADA ───────────────────────────────────────────────────────
    mostrarUIChaveEsgotada: function () {
        const container = document.getElementById('joao-messages');
        const card = document.createElement('div');
        card.className = 'joao-key-card';
        card.innerHTML = `
            <div class="joao-key-title">
                <span class="material-symbols-outlined" style="font-size:18px">warning</span>
                Cota de IA esgotada
            </div>
            <p style="color:#475569;line-height:1.5;margin:0 0 8px">A chave Groq associada atingiu o limite gratuito. Insira uma nova para reativar:</p>
            <input type="password" id="joao-new-key" class="joao-key-input" placeholder="gsk_...">
            <button class="joao-key-btn" onclick="JoaoAI.salvarNovaChave()">Ativar novo motor IA</button>
        `;
        container.appendChild(card);
        this.rolarParaFim();
    },

    salvarNovaChave: function () {
        const chave = document.getElementById('joao-new-key').value.trim();
        if (!chave) { alert('A chave não pode ser vazia.'); return; }
        localStorage.setItem('joao_groq_api_key', chave);
        document.getElementById('joao-messages').removeChild(
            document.getElementById('joao-messages').lastChild
        );
        this.adicionarMensagemUI('assistant', '✅ Chave atualizada! Estou online novamente. Pode repetir a pergunta.');
    }
};

// ─── BOOT ─────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    if (!window.JoaoFoiIniciado) {
        window.JoaoFoiIniciado = true;
        JoaoAI.init();
    }
});