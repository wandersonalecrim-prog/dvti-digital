
(async function () {
    const menu = document.getElementById("dvti-sidebar-global");
    if (!menu) return;

    const botao = document.getElementById("dvti-menu-mobile");

    for (let i = 0; i < 100 && !window.DVTIAuth; i++) {
        await new Promise(r => setTimeout(r, 100));
    }

    if (!window.DVTIAuth) return;

    try {
        const usuario = await window.DVTIAuth.exigirAcesso(
            ["administrador", "programador"]
        );

        if (!usuario) return;

        menu.querySelectorAll("[data-admin]").forEach(item => {
            item.hidden = usuario.perfil !== "administrador";
        });

        const programadas =
            new URLSearchParams(location.search).get("status")
                === "programada";

        menu.querySelectorAll(".menu-item").forEach(item => {
            const titulo = item.textContent.trim();

            if (titulo.includes("Programação")) {
                item.onclick = () => {
                    location.href =
                    "gestao-solicitacoes.html?abrir=1&status=programada";
                };

                if (programadas) item.classList.add("ativo");
            }

            if (
                titulo.includes("Solicitações") &&
                !programadas &&
                location.pathname.endsWith("gestao-solicitacoes.html")
            ) {
                item.classList.add("ativo");
            }
        });

        menu.hidden = false;
        botao.hidden = false;
        document.body.classList.add("dvti-menu-visivel");

        botao.onclick = () => {
            const aberto = menu.classList.toggle("aberta");
            botao.setAttribute("aria-expanded", String(aberto));
        };

    } catch (erro) {
        console.error("Menu DVTI:", erro);
    }
})();
