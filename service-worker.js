const CACHE_NAME = "treinos-cache-v2";

const ARQUIVOS_PARA_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./icones/icon-192.png",
    "./icones/icon-512.png",
    "./icones/apple-touch-icon.png"
];

// Instala o Service Worker e salva os arquivos principais.
self.addEventListener("install", (evento) => {
    evento.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(ARQUIVOS_PARA_CACHE);
            })
            .then(() => {
                return self.skipWaiting();
            })
    );
});

// Remove versões antigas do cache.
self.addEventListener("activate", (evento) => {
    evento.waitUntil(
        caches.keys()
            .then((nomesDosCaches) => {
                return Promise.all(
                    nomesDosCaches.map((nome) => {
                        if (nome !== CACHE_NAME) {
                            return caches.delete(nome);
                        }
                    })
                );
            })
            .then(() => {
                return self.clients.claim();
            })
    );
});

// Tenta buscar o arquivo na internet.
// Se estiver sem internet, utiliza a versão armazenada.
self.addEventListener("fetch", (evento) => {
    if (evento.request.method !== "GET") {
        return;
    }

    evento.respondWith(
        fetch(evento.request)
            .then((resposta) => {
                const copia = resposta.clone();

                caches.open(CACHE_NAME)
                    .then((cache) => {
                        cache.put(evento.request, copia);
                    });

                return resposta;
            })
            .catch(() => {
                return caches.match(evento.request);
            })
    );
});
