
// =====================================================
// DVTI DIGITAL 2.0
// Prefeitura Municipal de Nova Lima
// SEMAD | Divisao Municipal de Transportes
// 003 - Autenticacao e controle de acesso
// =====================================================

(function () {

    "use strict";

    const destinos = Object.freeze({

        administrador: "gestao.html",
        programador: "gestao.html",
        solicitante: "solicitante.html",
        motorista: "motorista.html"

    });


    // MEL-017 - PROTECAO DE SESSAO E RETORNO

    const paginaProtegida = [
        "gestao.html",
        "gestao-solicitacoes.html",
        "usuarios.html",
        "motoristas.html",
        "veiculos.html",
        "solicitante.html",
        "nova-solicitacao.html",
        "motorista.html"
    ].includes(location.pathname.split("/").pop());

    let identidadeValidada = null;
    let encerrando = false;
    let paginaSaindo = false;
    let revisao = 0;

    function identidade(usuario) {
        return JSON.stringify([
            usuario.id,
            usuario.perfil,
            usuario.secretaria_id
        ]);
    }

    function bloquearPainel(mensagem) {
        if (!paginaProtegida) return;
        revisao++;
        document.documentElement.classList.add("dvti-bloqueado");
        document.documentElement.dataset.dvtiMensagem = mensagem;
    }

    function liberarPainel() {
        if (!encerrando && !paginaSaindo &&
            !document.hidden && navigator.onLine &&
            identidadeValidada) {
            document.documentElement.classList.remove("dvti-bloqueado");
        }
    }

    async function revalidarPainel() {
        if (!identidadeValidada || encerrando || paginaSaindo) return;

        bloquearPainel("Validando segurança da sessão...");
        const atual = revisao;

        if (!navigator.onLine) {
            bloquearPainel("Sem conexão. Reconecte-se para continuar.");
            return;
        }

        try {
            const usuario = await obterUsuarioAtual();

            if (atual !== revisao) return;

            if (identidade(usuario) !== identidadeValidada) {
                window.location.reload();
                return;
            }

            liberarPainel();

        } catch (erro) {
            if (atual === revisao) {
                bloquearPainel(
                    "Não foi possível validar a sessão. Recarregue o aplicativo."
                );
            }
        }
    }

    if (paginaProtegida) {

        const estilo = document.createElement("style");
        estilo.textContent = `
            html.dvti-bloqueado body {
                display: none !important;
            }
            html.dvti-bloqueado::before {
                content: attr(data-dvti-mensagem);
                display: block;
                padding: 32px;
                text-align: center;
                font: 16px Arial, sans-serif;
                color: #333;
                background: #fff;
            }
        `;
        document.head.appendChild(estilo);

        bloquearPainel("Validando segurança da sessão...");

        window.addEventListener("offline", () => {
            bloquearPainel("Sem conexão. Reconecte-se para continuar.");
        });

        window.addEventListener("online", revalidarPainel);

        window.addEventListener("pagehide", () => {
            paginaSaindo = true;
            bloquearPainel("Validando segurança da sessão...");
        });

        window.addEventListener("pageshow", evento => {
            if (evento.persisted) {
                evento.stopImmediatePropagation();
                window.location.reload();
            }
        }, true);

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                bloquearPainel("Validando segurança da sessão...");
            } else {
                revalidarPainel();
            }
        });
    }

    // 01. OBTER CLIENTE SUPABASE

    function obterCliente() {

        if (!window.supabaseClient) {

            throw new Error(
                "Conexao com Supabase indisponivel."
            );

        }

        return window.supabaseClient;

    }

    // 02. IDENTIFICAR USUARIO AUTENTICADO

    async function obterUsuarioAtual() {

        const cliente = obterCliente();

        const { data, error } =
            await cliente.auth.getUser();

        if (error || !data.user) {

            throw new Error(
                "Sessao inexistente ou expirada."
            );

        }

        const {
            data: usuario,
            error: erroUsuario
        } = await cliente

            .from("usuarios")

            .select(
                "id,nome,email,perfil,ativo,secretaria_id"
            )

            .eq("id", data.user.id)

            .single();

        if (erroUsuario || !usuario) {

            throw new Error(
                "Cadastro nao localizado no DVTI Digital."
            );

        }

        if (usuario.ativo !== true) {

            throw new Error(
                "Usuario inativo. Procure a administracao."
            );

        }

        if (!Object.hasOwn(destinos, usuario.perfil)) {

            throw new Error(
                "Perfil de acesso nao autorizado."
            );

        }

        return usuario;

    }

    // 03. REALIZAR LOGIN

    async function entrar(email, senha) {

        const cliente = obterCliente();

        email = String(email || "")
            .trim()
            .toLowerCase();

        if (!email || !senha) {

            throw new Error(
                "Informe seu e-mail e sua senha."
            );

        }

        const { data, error } =
            await cliente.auth.signInWithPassword({

                email: email,
                password: senha

            });

        if (error || !data.session) {

            throw new Error(
                "Nao foi possivel entrar. " +
                "Confira suas credenciais e tente novamente."
            );

        }

        try {

            return await obterUsuarioAtual();

        } catch (erro) {

            await cliente.auth.signOut({
                scope: "local"
            });

            throw erro;

        }

    }

    // 04. REDIRECIONAR CONFORME O PERFIL

    function redirecionar(usuario) {

        if (
            !usuario ||
            usuario.ativo !== true ||
            !Object.hasOwn(destinos, usuario.perfil)
        ) {

            throw new Error(
                "Acesso nao autorizado."
            );

        }

        window.location.replace(
            destinos[usuario.perfil]
        );

    }

    // 05. ENCERRAR SESSAO

    async function sair() {

        encerrando = true;
        bloquearPainel("Encerrando sessão...");

        const cliente = obterCliente();

        const { error } =
            await cliente.auth.signOut({

                scope: "local"

            });

        if (error) {

            throw new Error(
                "Nao foi possivel confirmar o encerramento."
            );

        }

        window.location.replace("index.html");

    }

    // 06. PROTEGER PAGINAS INTERNAS

    async function exigirAcesso(perfisPermitidos) {

        try {

            const usuario =
                await obterUsuarioAtual();

            if (
                !Array.isArray(perfisPermitidos) ||
                !perfisPermitidos.includes(usuario.perfil)
            ) {

                throw new Error(
                    "Acesso nao autorizado."
                );

            }

            if (encerrando) return null;

            if (paginaProtegida) {
                const novaIdentidade = identidade(usuario);

                if (identidadeValidada &&
                    identidadeValidada !== novaIdentidade) {
                    bloquearPainel("Acesso alterado.");
                    window.location.reload();
                    return null;
                }

                identidadeValidada = novaIdentidade;
                liberarPainel();
            }

            return usuario;

        } catch (erro) {

            try {

                await obterCliente().auth.signOut({

                    scope: "local"

                });

            } finally {

                window.location.replace("index.html");

            }

            return null;

        }

    }

    // 07. DISPONIBILIZAR FUNCOES DO SISTEMA

    window.DVTIAuth = Object.freeze({

        entrar: entrar,

        sair: sair,

        obterUsuarioAtual: obterUsuarioAtual,

        redirecionar: redirecionar,

        exigirAcesso: exigirAcesso

    });

    console.info(
        "DVTI Digital - Modulo de autenticacao carregado."
    );

})();

// =====================================================
// FIM DO MODULO DE AUTENTICACAO
// =====================================================
