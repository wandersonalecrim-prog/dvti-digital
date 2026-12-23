// =====================================================
// DVTI DIGITAL 2.0
// Prefeitura Municipal de Nova Lima
// SEMAD | Divisao Municipal de Transportes
// Service Worker - Versao 1.0
// =====================================================

const CACHE_NAME = "dvti-digital-v10";

const ARQUIVOS_ESTATICOS = [
    "./css/tema-institucional.css",
    "./icons/logo-frota.svg",
    "./icons/icon-192.png",
    "./icons/icon-512.png",
    "./icons/apple-touch-icon.png",
    "./manifest.json"
];

const URLS_PERMITIDAS = new Set(
    ARQUIVOS_ESTATICOS.map(
        arquivo => new URL(
            arquivo,
            self.registration.scope
        ).href
    )
);

// INSTALACAO

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(
                    ARQUIVOS_ESTATICOS
                );
            })

    );

});

// ATIVACAO E LIMPEZA DE CACHE ANTIGO

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys()
            .then(nomes => {

                return Promise.all(

                    nomes
                        .filter(nome =>
                            nome.startsWith("dvti-digital-") &&
                            nome !== CACHE_NAME
                        )
                        .map(nome => caches.delete(nome))

                );

            })
            .then(() => self.clients.claim())

    );

});

// CONTROLE DE REQUISICOES

self.addEventListener("fetch", event => {

    const requisicao = event.request;

    // Nao armazenar requisicoes de envio de dados.

    if (requisicao.method !== "GET") {
        return;
    }

    // Somente arquivos estaticos autorizados.

    if (!URLS_PERMITIDAS.has(requisicao.url)) {
        return;
    }

    // Priorizar a versao atualizada pela internet.

    event.respondWith(

        fetch(requisicao, { cache: "no-cache" })
            .catch(() => {

                return caches.open(CACHE_NAME)
                    .then(cache =>
                        cache.match(requisicao)
                    )
                    .then(resposta =>
                        resposta || Response.error()
                    );

            })

    );

});

// FIM DO SERVICE WORKER

self.addEventListener("message", event => {
    if (event.data?.type === "DVTI_ATUALIZAR") {
        self.skipWaiting();
    }
});
