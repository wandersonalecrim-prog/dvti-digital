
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
