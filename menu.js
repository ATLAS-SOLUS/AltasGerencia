// Aguarda o HTML da página carregar e injeta o Menu Lateral, VLibras e o Agente IA (João)
document.addEventListener("DOMContentLoaded", () => {
    const menuContainer = document.getElementById("atlas-menu-lateral");
    
    // ========================================================
    // 1. INJEÇÃO DO MENU LATERAL (ALTO CONTRASTE E WAI-ARIA)
    // ========================================================
    if (menuContainer) {
        menuContainer.innerHTML = `
            <aside aria-label="Menu Lateral Principal" class="w-72 bg-[#001e40] text-white flex flex-col h-screen shadow-2xl z-40 flex-shrink-0 border-r border-white/10">
                
                <div class="p-6 border-b border-white/20 flex items-center gap-3" aria-hidden="true">
                    <span class="material-symbols-outlined text-3xl text-[#3ce36a]">account_balance_wallet</span>
                    <div class="text-xl font-bold tracking-tight font-headline uppercase text-white">
                        ATLAS <span class="font-light opacity-90">Gerência</span>
                    </div>
                </div>

                <nav aria-label="Navegação do Sistema" class="flex-grow overflow-y-auto py-4 px-3 space-y-2">
                    
                    <a href="dashboard.html" aria-label="Ir para Painel Principal" class="flex items-center gap-3 px-3 py-3 bg-white/10 rounded-md text-sm font-bold tracking-wide text-white hover:bg-white/20 transition-colors focus:ring-2 focus:ring-[#3ce36a] outline-none shadow-sm">
                        <span class="material-symbols-outlined text-[22px] text-[#3ce36a]" aria-hidden="true">dashboard</span> Painel Principal
                    </a>

                    <div class="pt-4">
                        <button id="btn-relatorios" aria-expanded="false" aria-controls="menu-relatorios" onclick="toggleMenu('menu-relatorios', this)" class="w-full flex justify-between items-center px-3 py-2.5 text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-colors group focus:ring-2 focus:ring-[#3ce36a] outline-none font-bold">
                            <div class="flex items-center gap-3 text-sm tracking-wide uppercase">
                                <span class="material-symbols-outlined text-[22px]" aria-hidden="true">analytics</span> Relatórios
                            </div>
                            <span class="material-symbols-outlined text-[20px] arrow-icon" aria-hidden="true">keyboard_arrow_down</span>
                        </button>
                        
                        <div id="menu-relatorios" role="region" aria-labelledby="btn-relatorios" class="submenu pl-10 pr-2 space-y-1.5 mt-2 hidden">
                            <a href="pesquisa_qualidade.html" class="block py-2 text-xs font-bold text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none">Pesquisa de Qualidade</a>
                            <a href="relatorio_quantitativo.html" class="block py-2 text-xs font-bold text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none border-b border-white/10 pb-3 mb-1">Relatório Quantitativo</a>
                            
                            <a href="pacientes_convenios.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Pacientes e Convênios</a>
                            <a href="idade_sexo.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Idade e Sexo</a>
                            <a href="pico_atendimento.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Pico de Atendimento</a>
                            <a href="exames_internos.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Exames Internos</a>
                            <a href="exames_terceirizados.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Exames (Apoio)</a>
                            <a href="medicos.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Médicos Requisitantes</a>
                            <a href="pre_faturamento.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Pré-Faturamento</a>
                            <a href="relatorio_geral.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Relatório Geral</a>
                        </div>
                    </div>

                    <div class="pt-3">
                        <button id="btn-config" aria-expanded="false" aria-controls="menu-config" onclick="toggleMenu('menu-config', this)" class="w-full flex justify-between items-center px-3 py-2.5 text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-colors group focus:ring-2 focus:ring-[#3ce36a] outline-none font-bold">
                            <div class="flex items-center gap-3 text-sm tracking-wide uppercase">
                                <span class="material-symbols-outlined text-[22px]" aria-hidden="true">settings</span> Configurações
                            </div>
                            <span class="material-symbols-outlined text-[20px] arrow-icon" aria-hidden="true">keyboard_arrow_down</span>
                        </button>
                        
                        <div id="menu-config" role="region" aria-labelledby="btn-config" class="submenu pl-10 pr-2 space-y-1.5 mt-2 hidden">
                            <a href="usuarios.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Usuários do Sistema</a>
                            <a href="servidor.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Servidor (API)</a>
                            <a href="conta.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Minha Conta</a>
                            <a href="termo.html" class="block py-2 text-xs font-bold text-white/80 hover:text-[#3ce36a] hover:translate-x-1 transition-all focus:outline-none focus:text-[#3ce36a]">Termos de Uso</a>
                        </div>
                    </div>

                </nav>

                <div class="p-5 border-t border-white/20 flex flex-col gap-4 mt-auto bg-black/20">
                    <button aria-label="Sair de forma segura do sistema" onclick="logout()" class="w-full flex items-center justify-center gap-2 px-3 py-3 bg-[#ba1a1a] text-white hover:brightness-110 rounded-md text-sm font-bold uppercase tracking-widest transition-colors focus:ring-2 focus:ring-white outline-none shadow-md">
                        <span class="material-symbols-outlined text-[20px]" aria-hidden="true">logout</span> Sair do Sistema
                    </button>
                    
                    <div class="text-center flex flex-col gap-1.5 opacity-90 cursor-default mt-2" tabindex="0" aria-label="Créditos do Sistema: Criado por Atlas Lab. Todos os direitos reservados. 2026.">
                        <span class="text-[12px] text-[#3ce36a] font-black uppercase tracking-widest flex items-center justify-center gap-1">
                            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">code</span> Criado por Atlas Lab
                        </span>
                        <span class="text-[10px] text-white/80 leading-tight font-bold">
                            Todos os direitos de código reservados.<br>
                            Inovar o mundo &copy; 2026
                        </span>
                    </div>
                </div>
            </aside>
        `;
    }

    // ========================================================
    // 2. INJEÇÃO DO PLUGIN VLIBRAS (Acessibilidade)
    // ========================================================
    if (!document.querySelector('[vw]')) {
        const vlibrasHTML = `
            <div vw class="enabled" style="z-index: 99999 !important;">
                <div vw-access-button class="active"></div>
                <div vw-plugin-wrapper>
                    <div class="vw-plugin-top-wrapper"></div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', vlibrasHTML);

        const scriptVlibras = document.createElement('script');
        scriptVlibras.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
        scriptVlibras.defer = true;
        scriptVlibras.onload = () => {
            new window.VLibras.Widget('https://vlibras.gov.br/app');
        };
        document.body.appendChild(scriptVlibras);
    }

    // ========================================================
    // 3. INJEÇÃO DO AGENTE IA (JOÃO) - FORÇANDO A INICIALIZAÇÃO
    // ========================================================
    setTimeout(() => {
        if (!document.querySelector('script[src="Joao.js"]')) {
            const scriptJoao = document.createElement('script');
            scriptJoao.src = "Joao.js"; 
            scriptJoao.onload = () => {
                if (typeof JoaoAI !== 'undefined') {
                    if (!document.getElementById('joao-btn')) {
                        JoaoAI.init();
                    }
                }
            };
            document.body.appendChild(scriptJoao);
        }
    }, 600); 
});

// ========================================================
// FUNÇÕES AUXILIARES GLOBAIS
// ========================================================

function toggleMenu(menuId, btnElement) {
    const menu = document.getElementById(menuId);
    
    // Lógica para esconder/mostrar (Tailwind approach)
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        if (btnElement) btnElement.setAttribute('aria-expanded', 'true');
    } else {
        menu.classList.add('hidden');
        if (btnElement) btnElement.setAttribute('aria-expanded', 'false');
    }
}

function logout() {
    localStorage.removeItem('atlas_logged_user');
    window.location.replace('index.html');
}