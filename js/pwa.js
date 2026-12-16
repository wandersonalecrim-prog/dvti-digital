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
                        "./service-worker.js"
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