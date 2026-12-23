// =====================================================
// DVTI DIGITAL 2.0
// Prefeitura Municipal de Nova Lima
// SEMAD | Divisao Municipal de Transportes
// Configuracao PWA - Versao 1.0
// =====================================================

(function () {

    "use strict";

    // REGISTRO DO SERVICE WORKER

    if ("serviceWorker" in navigator) {

        window.addEventListener("load", async () => {

            try {

                const registro =
                    await navigator.serviceWorker.register(
                        "./service-worker.js", { updateViaCache: "none" }
                    );

                console.info(
                    "DVTI Digital: Service Worker registrado.",
                    registro.scope
                );

            } catch (erro) {

                console.error(
                    "DVTI Digital: erro no Service Worker.",
                    erro
                );

            }

        });

    }

    // IDENTIFICACAO DO MODO APLICATIVO

    const modoAplicativo =
        window.matchMedia(
            "(display-mode: standalone)"
        ).matches ||
        window.navigator.standalone === true;

    if (modoAplicativo) {

        document.documentElement.classList.add(
            "dvti-modo-app"
        );

        console.info(
            "DVTI Digital em modo aplicativo."
        );

    }

    // MONITORAMENTO DA CONEXAO

    function atualizarConexao() {

        const conectado = navigator.onLine;

        document.documentElement.classList.toggle(
            "dvti-offline",
            !conectado
        );

        if (!conectado) {

            console.warn(
                "DVTI Digital: sem conexao com a internet."
            );

        }

    }

    window.addEventListener(
        "online",
        atualizarConexao
    );

    window.addEventListener(
        "offline",
        atualizarConexao
    );

    atualizarConexao();

    // CONFIRMACAO DE INSTALACAO

    window.addEventListener("appinstalled", () => {

        console.info(
            "DVTI Digital instalado com sucesso."
        );

    });

})();

// FIM DA CONFIGURACAO PWA

/* DVTI - Verificacao de atualizacoes PWA */
(() => {
    if (!("serviceWorker" in navigator)) return;

    let atualizarAgora = false;

    navigator.serviceWorker.addEventListener(
        "controllerchange", () => {
            if (atualizarAgora) window.location.reload();
        }
    );

    navigator.serviceWorker.ready.then(registro => {

        function avisar() {
            if (!registro.waiting ||
                !navigator.serviceWorker.controller ||
                document.getElementById("dvti-atualizar")) return;

            const botao = document.createElement("button");
            botao.id = "dvti-atualizar";
            botao.textContent = "Nova versão disponível — Atualizar";
            botao.style.cssText =
                "position:fixed;bottom:16px;right:16px;z-index:99999;" +
                "background:#16834b;color:white;padding:14px;" +
                "border:0;border-radius:8px;cursor:pointer;";

            botao.onclick = () => {
                if (!confirm("Salvou os dados em preenchimento? Atualizar agora?")) return;
                if (!registro.waiting) return;
                atualizarAgora = true;
                registro.waiting.postMessage({type:"DVTI_ATUALIZAR"});
            };

            document.body.appendChild(botao);
        }

        registro.addEventListener("updatefound", () => {
            const worker = registro.installing;
            worker?.addEventListener("statechange", () => {
                if (worker.state === "installed") avisar();
            });
        });

        function verificar() {
            if (navigator.onLine) {
                registro.update().then(avisar).catch(console.warn);
            }
        }

        avisar();
        verificar();

        window.addEventListener("online", verificar);
        document.addEventListener("visibilitychange", () => {
            if (!document.hidden) verificar();
        });
    });
})();
