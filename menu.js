// Aguarda o HTML da página carregar e injeta o Menu Lateral, VLibras e o Agente IA (João)
document.addEventListener("DOMContentLoaded", () => {
    const menuContainer = document.getElementById("atlas-menu-lateral");

    // ========================================================
    // 1. INJEÇÃO DO MENU LATERAL — DESIGN RENOVADO
    // ========================================================
    if (menuContainer) {
        menuContainer.innerHTML = `
            <style>
                #atlas-sidebar {
                    --sidebar-bg: #0a1628;
                    --accent: #3ce36a;
                    --accent-dim: rgba(60, 227, 106, 0.12);
                    --accent-border: rgba(60, 227, 106, 0.25);
                    --text-primary: rgba(255, 255, 255, 0.92);
                    --text-secondary: rgba(255, 255, 255, 0.45);
                    --divider: rgba(255, 255, 255, 0.07);
                    --hover-bg: rgba(255, 255, 255, 0.05);
                    --active-bg: rgba(60, 227, 106, 0.13);
                    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
                }

                #atlas-sidebar {
                    width: 240px;
                    background: var(--sidebar-bg);
                    display: flex;
                    flex-direction: column;
                    height: 100vh;
                    flex-shrink: 0;
                    border-right: 0.5px solid var(--divider);
                    position: relative;
                    z-index: 40;
                }

                /* === LOGO === */
                #atlas-sidebar .sb-logo {
                    padding: 20px 16px 16px;
                    border-bottom: 0.5px solid var(--divider);
                    display: flex;
                    align-items: center;
                    gap: 11px;
                }
                #atlas-sidebar .sb-logo-icon {
                    width: 34px;
                    height: 34px;
                    background: var(--accent);
                    border-radius: 9px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                #atlas-sidebar .sb-logo-icon svg {
                    width: 18px;
                    height: 18px;
                }
                #atlas-sidebar .sb-logo-name {
                    font-size: 13px;
                    font-weight: 700;
                    color: #fff;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                }
                #atlas-sidebar .sb-logo-name span {
                    font-weight: 400;
                    opacity: 0.55;
                    letter-spacing: 0.02em;
                    text-transform: none;
                    font-size: 11px;
                    display: block;
                    margin-top: 1px;
                }

                /* === NAV === */
                #atlas-sidebar .sb-nav {
                    flex: 1;
                    overflow-y: auto;
                    padding: 12px 10px;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    scrollbar-width: thin;
                    scrollbar-color: rgba(255,255,255,0.08) transparent;
                }

                #atlas-sidebar .sb-section-label {
                    font-size: 10px;
                    font-weight: 600;
                    color: var(--text-secondary);
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    padding: 14px 10px 5px;
                }

                /* Nav Link */
                #atlas-sidebar .sb-link {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 9px 10px;
                    border-radius: 8px;
                    color: var(--text-secondary);
                    font-size: 12.5px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background 0.15s, color 0.15s;
                    text-decoration: none;
                    border: none;
                    background: transparent;
                    width: 100%;
                    text-align: left;
                    outline: none;
                }
                #atlas-sidebar .sb-link svg {
                    width: 16px;
                    height: 16px;
                    flex-shrink: 0;
                    opacity: 0.6;
                    transition: opacity 0.15s;
                }
                #atlas-sidebar .sb-link:hover {
                    background: var(--hover-bg);
                    color: var(--text-primary);
                }
                #atlas-sidebar .sb-link:hover svg { opacity: 0.9; }
                #atlas-sidebar .sb-link.active {
                    background: var(--active-bg);
                    color: var(--accent);
                    border: 0.5px solid var(--accent-border);
                }
                #atlas-sidebar .sb-link.active svg { opacity: 1; }
                #atlas-sidebar .sb-link:focus-visible {
                    box-shadow: 0 0 0 2px var(--accent);
                }

                /* Submenu Toggle */
                #atlas-sidebar .sb-toggle {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 9px 10px;
                    border-radius: 8px;
                    color: var(--text-secondary);
                    font-size: 12.5px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background 0.15s, color 0.15s;
                    border: none;
                    background: transparent;
                    width: 100%;
                    text-align: left;
                    outline: none;
                }
                #atlas-sidebar .sb-toggle:hover {
                    background: var(--hover-bg);
                    color: var(--text-primary);
                }
                #atlas-sidebar .sb-toggle:focus-visible {
                    box-shadow: 0 0 0 2px var(--accent);
                }
                #atlas-sidebar .sb-toggle .left {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                #atlas-sidebar .sb-toggle .left svg {
                    width: 16px;
                    height: 16px;
                    opacity: 0.6;
                    transition: opacity 0.15s;
                }
                #atlas-sidebar .sb-toggle:hover .left svg { opacity: 0.9; }
                #atlas-sidebar .sb-chevron {
                    width: 14px;
                    height: 14px;
                    opacity: 0.35;
                    transition: transform 0.22s ease;
                    flex-shrink: 0;
                }
                #atlas-sidebar .sb-toggle[aria-expanded="true"] .sb-chevron {
                    transform: rotate(180deg);
                }
                #atlas-sidebar .sb-toggle[aria-expanded="true"] {
                    color: var(--text-primary);
                }

                /* Submenu Items */
                #atlas-sidebar .sb-submenu {
                    display: none;
                    flex-direction: column;
                    gap: 1px;
                    padding: 4px 0 6px 36px;
                    overflow: hidden;
                }
                #atlas-sidebar .sb-submenu.open {
                    display: flex;
                    animation: sbSlideDown 0.18s ease;
                }
                @keyframes sbSlideDown {
                    from { opacity: 0; transform: translateY(-4px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                #atlas-sidebar .sb-sub-link {
                    font-size: 11.5px;
                    color: rgba(255,255,255,0.4);
                    padding: 6px 8px;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: color 0.12s, background 0.12s;
                    text-decoration: none;
                    display: block;
                }
                #atlas-sidebar .sb-sub-link:hover {
                    color: var(--accent);
                    background: var(--accent-dim);
                }
                #atlas-sidebar .sb-sub-link.highlight {
                    color: rgba(60, 227, 106, 0.65);
                }
                #atlas-sidebar .sb-sub-link.highlight:hover {
                    color: var(--accent);
                }
                #atlas-sidebar .sb-sub-divider {
                    height: 0.5px;
                    background: var(--divider);
                    margin: 4px 0;
                }

                /* === FOOTER === */
                #atlas-sidebar .sb-footer {
                    padding: 12px 10px 14px;
                    border-top: 0.5px solid var(--divider);
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }
                #atlas-sidebar .sb-logout {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    padding: 9px;
                    background: rgba(186, 26, 26, 0.15);
                    border: 0.5px solid rgba(186, 26, 26, 0.35);
                    border-radius: 8px;
                    color: #f08080;
                    font-size: 12px;
                    font-weight: 600;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                    cursor: pointer;
                    transition: background 0.15s, border-color 0.15s;
                    width: 100%;
                    outline: none;
                }
                #atlas-sidebar .sb-logout:hover {
                    background: rgba(186, 26, 26, 0.28);
                    border-color: rgba(186, 26, 26, 0.55);
                }
                #atlas-sidebar .sb-logout:focus-visible {
                    box-shadow: 0 0 0 2px rgba(186,26,26,0.5);
                }
                #atlas-sidebar .sb-logout svg {
                    width: 14px;
                    height: 14px;
                }
                #atlas-sidebar .sb-credits {
                    text-align: center;
                    font-size: 10px;
                    color: rgba(255,255,255,0.18);
                    line-height: 1.6;
                }
                #atlas-sidebar .sb-credits strong {
                    color: rgba(60, 227, 106, 0.45);
                    font-weight: 600;
                }
            </style>

            <aside id="atlas-sidebar" aria-label="Menu Lateral Principal">

                <!-- LOGO -->
                <div class="sb-logo" aria-hidden="true">
                    <div class="sb-logo-icon">
                        <svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="2" y="2" width="6" height="6" rx="1.5" fill="#0a1628"/>
                            <rect x="10" y="2" width="6" height="6" rx="1.5" fill="#0a1628" opacity="0.6"/>
                            <rect x="2" y="10" width="6" height="6" rx="1.5" fill="#0a1628" opacity="0.55"/>
                            <rect x="10" y="10" width="6" height="6" rx="1.5" fill="#0a1628" opacity="0.25"/>
                        </svg>
                    </div>
                    <div class="sb-logo-name">
                        ATLAS
                        <span>Gerência</span>
                    </div>
                </div>

                <!-- NAV -->
                <nav class="sb-nav" aria-label="Navegação do Sistema">

                    <a href="dashboard.html" class="sb-link active" aria-label="Ir para Painel Principal">
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor"/>
                            <rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor" opacity="0.5"/>
                            <rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor" opacity="0.5"/>
                            <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" opacity="0.25"/>
                        </svg>
                        Painel principal
                    </a>

                    <div class="sb-section-label" aria-hidden="true">Relatórios</div>

                    <!-- Relatórios submenu -->
                    <button
                        id="btn-relatorios"
                        class="sb-toggle"
                        aria-expanded="true"
                        aria-controls="menu-relatorios"
                        onclick="atlasToggleMenu('menu-relatorios', this)"
                    >
                        <span class="left">
                            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                <path d="M2 12l3-4 3 2 3-5 3 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            Relatórios
                        </span>
                        <svg class="sb-chevron" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M3 5l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                    </button>
                    <div id="menu-relatorios" class="sb-submenu open" role="region" aria-labelledby="btn-relatorios">
                        <a href="pesquisa_qualidade.html" class="sb-sub-link highlight">Pesquisa de qualidade</a>
                        <a href="relatorio_quantitativo.html" class="sb-sub-link highlight">Relatório quantitativo</a>
                        <div class="sb-sub-divider" aria-hidden="true"></div>
                        <a href="pacientes_convenios.html" class="sb-sub-link">Pacientes e convênios</a>
                        <a href="idade_sexo.html" class="sb-sub-link">Idade e sexo</a>
                        <a href="relatorio_bairros.html" class="sb-sub-link">Relatório de bairros</a>
                        <a href="pico_atendimento.html" class="sb-sub-link">Pico de atendimento</a>
                        <a href="exames_internos.html" class="sb-sub-link">Exames internos</a>
                        <a href="exames_terceirizados.html" class="sb-sub-link">Exames (apoio)</a>
                        <a href="medicos.html" class="sb-sub-link">Médicos requisitantes</a>
                        <a href="pre_faturamento.html" class="sb-sub-link">Pré-faturamento</a>
                        <a href="relatorio_geral.html" class="sb-sub-link">Relatório geral</a>
                    </div>

                    <div class="sb-section-label" aria-hidden="true">Sistema</div>

                    <!-- Configurações submenu -->
                    <button
                        id="btn-config"
                        class="sb-toggle"
                        aria-expanded="false"
                        aria-controls="menu-config"
                        onclick="atlasToggleMenu('menu-config', this)"
                    >
                        <span class="left">
                            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                <circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.4"/>
                                <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.2 3.2l1.4 1.4M11.4 11.4l1.4 1.4M3.2 12.8l1.4-1.4M11.4 4.6l1.4-1.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                            </svg>
                            Configurações
                        </span>
                        <svg class="sb-chevron" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                            <path d="M3 5l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                    </button>
                    <div id="menu-config" class="sb-submenu" role="region" aria-labelledby="btn-config">
                        <a href="usuarios.html" class="sb-sub-link">Usuários do sistema</a>
                        <a href="servidor.html" class="sb-sub-link">Servidor (API)</a>
                        <a href="conta.html" class="sb-sub-link">Minha conta</a>
                        <a href="termo.html" class="sb-sub-link">Termos de uso</a>
                    </div>

                </nav>

                <!-- FOOTER -->
                <div class="sb-footer">
                    <button
                        class="sb-logout"
                        aria-label="Sair de forma segura do sistema"
                        onclick="logout()"
                    >
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M10 11l3-3-3-3M13 8H6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Sair do sistema
                    </button>
                    <div class="sb-credits" aria-label="Créditos: Criado por Atlas Lab. Todos os direitos reservados. 2026.">
                        <strong>Atlas Lab</strong> · Todos os direitos reservados · 2026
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
    // 3. INJEÇÃO DO AGENTE IA (JOÃO)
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

function atlasToggleMenu(menuId, btnElement) {
    const menu = document.getElementById(menuId);
    if (!menu) return;
    const isOpen = menu.classList.contains('open');
    menu.classList.toggle('open', !isOpen);
    if (btnElement) {
        btnElement.setAttribute('aria-expanded', String(!isOpen));
    }
}

// Mantém compatibilidade com código legado que chame toggleMenu()
function toggleMenu(menuId, btnElement) {
    atlasToggleMenu(menuId, btnElement);
}

function logout() {
    localStorage.removeItem('atlas_logged_user');
    window.location.replace('index.html');
}