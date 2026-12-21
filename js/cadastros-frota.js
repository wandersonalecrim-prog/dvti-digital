(function(){
"use strict";

const el = id => document.getElementById(id);
const pagina = document.querySelector("[data-tabela][data-rpc]");
const form = el("form-cadastro");
const cliente = window.supabaseClient;
const perfis = ["administrador","programador"];
const secretarias = new Map();

function mensagem(texto,tipo=""){
    el("status").textContent = texto;
    el("status").className = "status "+tipo;
}


// DVTI_MOTORISTAS_ACOES

const telaMotoristas = pagina.dataset.tabela === "motoristas";
const telaVeiculos = pagina.dataset.tabela === "veiculos";
const telaEditavel = telaMotoristas || telaVeiculos;
// DVTI_VEICULOS_ACOES

let motoristaEdicao = null;
let perfilCadastro = "";

const cancelarEdicao = document.createElement("button");

cancelarEdicao.type = "button";
cancelarEdicao.textContent = "Cancelar edicao";
cancelarEdicao.className = "dvti-btn-cancelar";
cancelarEdicao.hidden = true;

if (telaEditavel) {
    form.appendChild(cancelarEdicao);
}

function encerrarEdicao() {
    motoristaEdicao = null;
    form.reset();
    form.querySelector('button[type="submit"]').textContent =
        "Cadastrar";
    cancelarEdicao.hidden = true;
}

cancelarEdicao.onclick = encerrarEdicao;

function editarMotorista(registro) {

    motoristaEdicao = registro.id;

    const mapa = telaVeiculos ? {
        p_placa: "placa",
        p_marca: "marca",
        p_modelo: "modelo",
        p_ano: "ano",
        p_tipo: "tipo",
        p_propriedade: "propriedade",
        p_secretaria_id: "secretaria_id",
        p_capacidade: "capacidade",
        p_km_atual: "km_atual",
        p_contrato: "contrato",
        p_empresa: "empresa_responsavel",
        p_valor_locacao: "valor_locacao_mensal"
    } : {
        p_nome: "nome",
        p_matricula: "matricula",
        p_secretaria_id: "secretaria_id",
        p_categoria_cnh: "categoria_cnh",
        p_validade_cnh: "validade_cnh",
        p_vinculo: "vinculo",
        p_telefone: "telefone",
        p_empresa: "empresa_responsavel",
        p_numero_cnh: "numero_cnh"
    };

    for (const [campo, coluna] of Object.entries(mapa)) {
        const input = form.elements.namedItem(campo);
        if (input) input.value = registro[coluna] ?? "";
    }

    form.querySelector('button[type="submit"]').textContent =
        "Salvar alteracoes";

    cancelarEdicao.hidden = false;

    form.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    mensagem(telaVeiculos
        ? "Editando veiculo: " + registro.placa
        : "Editando motorista: " + registro.nome);
}

function confirmarInativacao(nome) {

    return new Promise(resolve => {

        const dialog = document.createElement("dialog");
        dialog.className = "dvti-dialog-motorista";

        const titulo = document.createElement("h3");
        titulo.textContent = "Confirmar inativacao";

        const texto = document.createElement("p");
        texto.textContent =
            "Deseja inativar " +
            (telaVeiculos ? "o veiculo " : "o motorista ") + nome +
            "? O historico sera preservado.";

        const cancelar = document.createElement("button");
        cancelar.type = "button";
        cancelar.textContent = "Cancelar";
        cancelar.className = "dvti-btn-cancelar";
        cancelar.onclick = () => dialog.close("cancelar");

        const confirmar = document.createElement("button");
        confirmar.type = "button";
        confirmar.textContent = "Confirmar inativacao";
        confirmar.className = "dvti-btn-inativar";
        confirmar.onclick = () => dialog.close("confirmar");

        dialog.append(titulo, texto, cancelar, confirmar);
        document.body.appendChild(dialog);

        dialog.addEventListener("close", () => {
            const confirmado = dialog.returnValue === "confirmar";
            dialog.remove();
            resolve(confirmado);
        }, {once:true});

        dialog.showModal();
    });
}

function criarAcoesMotorista(registro) {

    const td = document.createElement("td");
    td.className = "dvti-acoes-motorista";

    const editar = document.createElement("button");
    editar.type = "button";
    editar.className = "dvti-btn-editar";
    editar.textContent = "Editar";
    editar.onclick = () => editarMotorista(registro);

    td.appendChild(editar);

    if (perfilCadastro === "administrador") {

        const inativar = document.createElement("button");
        inativar.type = "button";
        inativar.className = "dvti-btn-inativar";

        inativar.textContent = registro.ativo
            ? "Inativar" : "Inativo";

        inativar.disabled = !registro.ativo;

        inativar.onclick = async () => {

            if (!await confirmarInativacao(telaVeiculos ? registro.placa : registro.nome)) return;

            inativar.disabled = true;

            try {

                const usuario = await DVTIAuth.exigirAcesso([
                    "administrador"
                ]);

                if (!usuario) return;

                const {error} = await cliente.rpc(
                    telaVeiculos ? "inativar_veiculo" : "inativar_motorista",
                    {p_id: registro.id}
                );

                if (error) throw error;

                if (motoristaEdicao === registro.id) {
                    encerrarEdicao();
                }

                mensagem(telaVeiculos
                    ? "Veiculo inativado com sucesso."
                    : "Motorista inativado com sucesso.", "sucesso");
                await listar();

            } catch (erro) {
                mensagem(erro.message || "Inativacao nao realizada.", "erro");
            } finally {
                inativar.disabled = false;
            }
        };

        td.appendChild(inativar);
    }

    return td;
}


async function listar(){
    const colunas = [...document.querySelectorAll("th[data-col]")]
        .map(th => th.dataset.col);

    const camposConsulta = telaMotoristas
        ? [...new Set([...colunas,
            "id","telefone","empresa_responsavel","numero_cnh"])]
        : telaVeiculos
        ? [...new Set([...colunas,
            "id","marca","ano","propriedade","capacidade",
            "contrato","empresa_responsavel","valor_locacao_mensal"])]
        : colunas;

    const filtroFrota = new URLSearchParams(location.search).get("frota");

    let consulta = cliente
        .from(pagina.dataset.tabela)
        .select(camposConsulta.join(","));

    if (pagina.dataset.tabela === "veiculos") {
        if (filtroFrota === "ativos") {
            consulta = consulta.eq("ativo", true);
        }
        if (filtroFrota === "disponiveis") {
            consulta = consulta.eq("ativo", true)
                               .eq("status", "disponivel");
        }
    }

    const {data,error} = await consulta.order(colunas[0]);

    if(error) throw error;

    el("registros").replaceChildren();

    for(const registro of data){
        const tr = document.createElement("tr");

        for(const coluna of colunas){
            const td = document.createElement("td");
            let valor = registro[coluna];

            if(coluna==="secretaria_id"){
                valor = secretarias.get(valor) || "—";
            }

            if(coluna==="ativo"){
                valor = valor ? "Sim" : "Não";
            }

            if(coluna==="validade_cnh" && valor){
                valor = valor.split("-").reverse().join("/");
            }

            td.textContent = valor ?? "—";
            tr.appendChild(td);
        }

        if (telaEditavel) {
            tr.appendChild(criarAcoesMotorista(registro));
        }

        el("registros").appendChild(tr);
    }

    el("quantidade").textContent =
        data.length+" registro(s) exibido(s)";
}

async function inicializar(){
    try{
        const usuario = await DVTIAuth.exigirAcesso(perfis);
        if(!usuario) return;
        perfilCadastro = usuario.perfil;

        el("usuario-nome").textContent = usuario.nome;

        el("usuario-perfil").textContent =
            usuario.perfil === "administrador"
            ? "Administrador" : "Programador DVTI";

        el("avatar").textContent = usuario.nome.trim().split(/\s+/)
            .slice(0,2).map(n=>n[0]).join("").toUpperCase();

        if(usuario.perfil!=="administrador"){
            document.querySelectorAll("[data-admin]")
                .forEach(item=>item.hidden=true);
        }

        el("carregamento").hidden=true;
        el("sistema").hidden=false;

        const {data,error} = await cliente
            .from("secretarias")
            .select("id,nome,ativo")
            .order("nome");

        if(error) throw error;

        const select = form.elements.namedItem("p_secretaria_id");

        for(const secretaria of data){
            secretarias.set(secretaria.id,secretaria.nome);

            if(secretaria.ativo){
                select.add(new Option(secretaria.nome,secretaria.id));
            }
        }

        await listar();
        form.hidden=false;
        mensagem("Cadastros carregados.","sucesso");

    }catch(erro){
        mensagem("Não foi possível carregar os cadastros.","erro");
        el("carregamento").textContent =
            "Não foi possível carregar o sistema.";
    }
}

form.addEventListener("submit",async evento=>{
    evento.preventDefault();

    const botao=form.querySelector('button[type="submit"]');
    botao.disabled=true;

    try{
        const usuario=await DVTIAuth.exigirAcesso(perfis);
        if(!usuario) return;

        const parametros={};

        for(const campo of form.elements){
            if(!campo.name) continue;

            const valor=campo.value.trim();

            parametros[campo.name]=valor==="" ? null :
                campo.type==="number" ? Number(valor) : valor;
        }

        const editando = telaEditavel && motoristaEdicao !== null;

        if (editando) {
            parametros.p_id = motoristaEdicao;
        }

        const {error}=await cliente.rpc(
            editando ? (telaVeiculos ? "atualizar_veiculo" : "atualizar_motorista")
            : pagina.dataset.rpc,
            parametros
        );

        if(error) throw error;

        form.reset();
        if (telaEditavel) encerrarEdicao();
        mensagem(editando
            ? (telaVeiculos
                ? "Veiculo atualizado com sucesso."
                : "Motorista atualizado com sucesso.")
            : "Cadastro realizado com sucesso.", "sucesso");

        try{
            await listar();
        }catch(erro){
            mensagem("Cadastro realizado. Recarregue a página para atualizar a lista.");
        }

    }catch(erro){
        mensagem("Cadastro não realizado: "+
            (erro.message || "Verifique os dados."),"erro");
    }finally{
        botao.disabled=false;
    }
});

el("btn-menu").addEventListener("click",function(){
    const aberto=el("sidebar").classList.toggle("aberta");
    this.setAttribute("aria-expanded",String(aberto));
});

el("btn-sair").addEventListener("click",async()=>{
    try{
        await DVTIAuth.sair();
    }catch(erro){
        mensagem("Não foi possível encerrar a sessão.","erro");
    }
});

inicializar();

})();
