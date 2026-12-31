// Oportuniza - registro anonimo de visualizacoes e cliques (Etapas 5 e 6).
// Coleta somente: pagina, plataforma, origem, dispositivo, navegador,
// sistema e um identificador anonimo do navegador. Sem IP, sem nome,
// sem e-mail e sem qualquer dado pessoal.
(function () {
    var config = window.OPORTUNIZA_SUPABASE;
    if (!config) return;

    function visitorId() {
        try {
            var id = localStorage.getItem("oportuniza-visitor");
            if (!id) {
                id = "v" + Math.random().toString(36).slice(2) + Date.now().toString(36);
                localStorage.setItem("oportuniza-visitor", id);
            }
            return id;
        } catch (e) {
            return null;
        }
    }

    function device() {
        var ua = navigator.userAgent || "";
        if (/iPad|Tablet/i.test(ua)) return "tablet";
        if (/Mobi|Android|iPhone/i.test(ua)) return "celular";
        return "computador";
    }

    function browser() {
        var ua = navigator.userAgent || "";
        if (/Edg\//.test(ua)) return "Edge";
        if (/OPR\//.test(ua)) return "Opera";
        if (/Chrome\//.test(ua)) return "Chrome";
        if (/Firefox\//.test(ua)) return "Firefox";
        if (/Safari\//.test(ua)) return "Safari";
        return "Outro";
    }

    function os() {
        var ua = navigator.userAgent || "";
        if (/Android/i.test(ua)) return "Android";
        if (/iPhone|iPad|iOS/i.test(ua)) return "iOS";
        if (/Windows/i.test(ua)) return "Windows";
        if (/Mac OS/i.test(ua)) return "macOS";
        if (/Linux/i.test(ua)) return "Linux";
        return "Outro";
    }

    function source() {
        var ref = document.referrer || "";
        if (!ref) return "direto";
        try {
            var host = new URL(ref).hostname;
            if (host === window.location.hostname) return "interno";
            if (/google\./.test(host)) return "google";
            if (/facebook\.|instagram\.|tiktok\.|youtube\.|twitter\.|x\.com|whatsapp/.test(host)) return "redes sociais";
            return host;
        } catch (e) {
            return "outros";
        }
    }

    function platformFromPage() {
        var parts = window.location.pathname.split("/").filter(Boolean);
        var last = parts[parts.length - 1];
        if (last === "oportuniza" || !last) return null;
        return last;
    }

    function send(event) {
        var payload = {
            type: event.type,
            page: window.location.pathname,
            platform: event.platform || platformFromPage(),
            link_id: event.link_id || null,
            referrer: document.referrer || null,
            source: source(),
            device: device(),
            browser: browser(),
            os: os(),
            visitor_id: visitorId()
        };
        try {
            fetch(config.url + "/rest/v1/events", {
                method: "POST",
                headers: {
                    "apikey": config.anonKey,
                    "Authorization": "Bearer " + config.anonKey,
                    "Content-Type": "application/json",
                    "Prefer": "return=minimal"
                },
                body: JSON.stringify(payload),
                keepalive: true
            }).catch(function () {});
        } catch (e) {}
    }

    send({ type: "pageview" });

    document.addEventListener("click", function (event) {
        var link = event.target.closest ? event.target.closest("a[data-referral-link]") : null;
        if (link) {
            send({ type: "click", link_id: link.getAttribute("href") });
        }
    });
})();
