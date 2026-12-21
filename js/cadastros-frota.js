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

async function listar(){
    const colunas = [...document.querySelectorAll("th[data-col]")]
        .map(th => th.dataset.col);

    const {data,error} = await cliente
        .from(pagina.dataset.tabela)
        .select(colunas.join(","))
        .order(colunas[0]);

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

        el("registros").appendChild(tr);
    }

    el("quantidade").textContent =
        data.length+" registro(s) exibido(s)";
}

async function inicializar(){
    try{
        const usuario = await DVTIAuth.exigirAcesso(perfis);
        if(!usuario) return;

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

        const {error}=await cliente.rpc(
            pagina.dataset.rpc,parametros
        );

        if(error) throw error;

        form.reset();
        mensagem("Cadastro realizado com sucesso.","sucesso");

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
