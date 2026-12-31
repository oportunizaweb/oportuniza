// Painel administrativo do Oportuniza - Etapa 3: estrutura + login.
(function () {
    var config = window.OPORTUNIZA_SUPABASE;
    var supabase = window.supabase.createClient(config.url, config.anonKey);

    var loadingView = document.getElementById("loading-view");
    var loginView = document.getElementById("login-view");
    var setPasswordView = document.getElementById("set-password-view");
    var panelView = document.getElementById("panel-view");

    function show(view) {
        loadingView.hidden = true;
        loginView.hidden = view !== loginView;
        setPasswordView.hidden = view !== setPasswordView;
        panelView.hidden = view !== panelView;
    }

    // Convite ou recuperacao de senha chegam com type=invite/recovery na URL.
    var hash = window.location.hash || "";
    var needsPassword = hash.indexOf("type=invite") !== -1 || hash.indexOf("type=recovery") !== -1;

    supabase.auth.onAuthStateChange(function (event, session) {
        if (needsPassword && session) {
            show(setPasswordView);
        } else if (session) {
            document.getElementById("admin-email").textContent = session.user.email;
            show(panelView);
        } else {
            show(loginView);
        }
    });

    document.getElementById("login-form").addEventListener("submit", function (event) {
        event.preventDefault();
        var errorBox = document.getElementById("login-error");
        errorBox.hidden = true;
        supabase.auth.signInWithPassword({
            email: document.getElementById("login-email").value.trim(),
            password: document.getElementById("login-password").value
        }).then(function (result) {
            if (result.error) {
                errorBox.textContent = "E-mail ou senha incorretos. Confira e tente de novo.";
                errorBox.hidden = false;
            }
        });
    });

    document.getElementById("forgot-password").addEventListener("click", function () {
        var email = document.getElementById("login-email").value.trim();
        var message = document.getElementById("login-message");
        if (!email) {
            message.textContent = "Digite seu e-mail acima e clique de novo em Esqueci minha senha.";
            message.hidden = false;
            return;
        }
        supabase.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + window.location.pathname
        }).then(function () {
            message.textContent = "Se o e-mail estiver cadastrado, você receberá um link para criar nova senha.";
            message.hidden = false;
        });
    });

    document.getElementById("set-password-form").addEventListener("submit", function (event) {
        event.preventDefault();
        var errorBox = document.getElementById("set-password-error");
        var password = document.getElementById("new-password").value;
        var confirm = document.getElementById("confirm-password").value;
        errorBox.hidden = true;
        if (password !== confirm) {
            errorBox.textContent = "As senhas não conferem. Digite a mesma senha nos dois campos.";
            errorBox.hidden = false;
            return;
        }
        supabase.auth.updateUser({ password: password }).then(function (result) {
            if (result.error) {
                errorBox.textContent = "Não foi possível salvar a senha. Abra o link do e-mail de novo e tente outra vez.";
                errorBox.hidden = false;
                return;
            }
            needsPassword = false;
            history.replaceState(null, "", window.location.pathname);
            supabase.auth.getSession().then(function (sessionResult) {
                var session = sessionResult.data.session;
                if (session) {
                    document.getElementById("admin-email").textContent = session.user.email;
                    show(panelView);
                } else {
                    show(loginView);
                }
            });
        });
    });

    document.getElementById("logout-button").addEventListener("click", function () {
        supabase.auth.signOut();
    });

    var titles = {
        dashboard: "Dashboard",
        visitantes: "Visitantes",
        visualizacoes: "Visualizações",
        cliques: "Cliques",
        plataformas: "Plataformas",
        ranking: "Ranking",
        origem: "Origem dos acessos",
        configuracoes: "Configurações"
    };

    document.querySelectorAll(".nav-item[data-section]").forEach(function (button) {
        button.addEventListener("click", function () {
            document.querySelectorAll(".nav-item[data-section]").forEach(function (item) {
                item.classList.remove("active");
            });
            button.classList.add("active");
            var section = button.getAttribute("data-section");
            document.getElementById("section-title").textContent = titles[section];
            Object.keys(titles).forEach(function (key) {
                document.getElementById("section-" + key).hidden = key !== section;
            });
        });
    });

    // Etapa 4: indicadores reais do dashboard.
    var currentDays = 7;

    function loadDashboard() {
        var note = document.getElementById("dashboard-note");
        var since = new Date();
        if (currentDays === 1) {
            since.setHours(0, 0, 0, 0);
        } else {
            since.setDate(since.getDate() - (currentDays - 1));
            since.setHours(0, 0, 0, 0);
        }
        supabase.from("events")
            .select("type, platform, visitor_id")
            .gte("created_at", since.toISOString())
            .limit(10000)
            .then(function (result) {
                if (result.error) {
                    note.textContent = "Não foi possível carregar os indicadores agora.";
                    return;
                }
                var rows = result.data || [];
                var pageviews = rows.filter(function (r) { return r.type === "pageview"; });
                var clicks = rows.filter(function (r) { return r.type === "click"; });
                var visitors = {};
                pageviews.forEach(function (r) { if (r.visitor_id) visitors[r.visitor_id] = true; });
                var byPlatform = {};
                pageviews.forEach(function (r) {
                    if (r.platform) byPlatform[r.platform] = (byPlatform[r.platform] || 0) + 1;
                });
                var top = null;
                Object.keys(byPlatform).forEach(function (key) {
                    if (!top || byPlatform[key] > byPlatform[top]) top = key;
                });
                var names = {};
                (typeof platforms !== "undefined" ? platforms : []).forEach(function (p) { names[p.id] = p.name; });
                document.getElementById("card-visitors").textContent = Object.keys(visitors).length;
                document.getElementById("card-pageviews").textContent = pageviews.length;
                document.getElementById("card-clicks").textContent = clicks.length;
                document.getElementById("card-rate").textContent =
                    pageviews.length ? Math.round((clicks.length / pageviews.length) * 100) + "%" : "0%";
                document.getElementById("card-platforms").textContent = (typeof platforms !== "undefined" ? platforms : []).length;
                document.getElementById("card-top").textContent = top ? (names[top] || top) : "—";
                note.textContent = rows.length
                    ? "Números reais do período selecionado."
                    : "Ainda sem acessos registrados neste período. A contagem começou agora.";
            });
    }

    document.querySelectorAll(".period-button").forEach(function (button) {
        button.addEventListener("click", function () {
            document.querySelectorAll(".period-button").forEach(function (item) {
                item.classList.remove("active");
            });
            button.classList.add("active");
            currentDays = parseInt(button.getAttribute("data-days"), 10);
            loadDashboard();
        });
    });

    var dashboardLoaded = false;
    supabase.auth.onAuthStateChange(function (event, session) {
        if (session && !dashboardLoaded) {
            dashboardLoaded = true;
            loadDashboard();
        }
    });

    // Etapas 7 e 8: ranking, graficos e origem (mesmo periodo do dashboard).
    var rankingSort = "views";
    var charts = {};

    function platformInfo() {
        var info = {};
        (typeof platforms !== "undefined" ? platforms : []).forEach(function (p) {
            info[p.id] = { name: p.name, category: p.category };
        });
        return info;
    }

    function fetchEvents(callback) {
        var since = new Date();
        if (currentDays === 1) { since.setHours(0, 0, 0, 0); }
        else { since.setDate(since.getDate() - (currentDays - 1)); since.setHours(0, 0, 0, 0); }
        supabase.from("events")
            .select("type, platform, visitor_id, source, device, browser, os, created_at")
            .gte("created_at", since.toISOString())
            .order("created_at", { ascending: true })
            .limit(10000)
            .then(function (result) { callback(result.error ? [] : (result.data || [])); });
    }

    function drawChart(id, type, labels, data, color) {
        var canvas = document.getElementById(id);
        if (!canvas || typeof Chart === "undefined") return;
        if (charts[id]) charts[id].destroy();
        charts[id] = new Chart(canvas, {
            type: type,
            data: { labels: labels, datasets: [{ data: data, backgroundColor: color, borderColor: color, fill: type === "line" ? false : true, tension: 0.3 }] },
            options: { responsive: true, plugins: { legend: { display: type === "doughnut" } }, scales: type === "doughnut" ? {} : { y: { beginAtZero: true, ticks: { precision: 0 } } } }
        });
    }

    function loadRankingAndCharts() {
        fetchEvents(function (rows) {
            var info = platformInfo();
            var stats = {};
            rows.forEach(function (r) {
                if (!r.platform || !info[r.platform]) return;
                if (!stats[r.platform]) stats[r.platform] = { views: 0, clicks: 0 };
                if (r.type === "pageview") stats[r.platform].views++;
                if (r.type === "click") stats[r.platform].clicks++;
            });
            var list = Object.keys(info).map(function (id) {
                var st = stats[id] || { views: 0, clicks: 0 };
                return { id: id, name: info[id].name, category: info[id].category,
                    views: st.views, clicks: st.clicks,
                    rate: st.views ? Math.round((st.clicks / st.views) * 100) : 0 };
            });
            list.sort(function (a, b) { return b[rankingSort] - a[rankingSort]; });
            document.getElementById("ranking-body").innerHTML = list.map(function (p, i) {
                return "<tr><td>" + (i + 1) + "</td><td>" + p.name + "</td><td>" + p.category +
                    "</td><td>" + p.views + "</td><td>" + p.clicks + "</td><td>" + p.rate + "%</td></tr>";
            }).join("");
            document.getElementById("ranking-note").textContent = rows.length
                ? "Ranking do período selecionado no Dashboard."
                : "Ainda sem acessos registrados neste período.";

            var days = [], byDay = {};
            for (var d = currentDays - 1; d >= 0; d--) {
                var date = new Date(); date.setDate(date.getDate() - d);
                var key = date.toISOString().slice(0, 10);
                days.push(key.slice(8, 10) + "/" + key.slice(5, 7));
                byDay[key] = { visitors: {}, views: 0, clicks: 0 };
            }
            var byCategory = {};
            rows.forEach(function (r) {
                var key = (r.created_at || "").slice(0, 10);
                if (byDay[key]) {
                    if (r.type === "pageview") { byDay[key].views++; if (r.visitor_id) byDay[key].visitors[r.visitor_id] = true; }
                    if (r.type === "click") byDay[key].clicks++;
                }
                if (r.type === "pageview" && r.platform && info[r.platform]) {
                    var cat = info[r.platform].category;
                    byCategory[cat] = (byCategory[cat] || 0) + 1;
                }
            });
            var keys = Object.keys(byDay);
            drawChart("chart-visitors", "line", days, keys.map(function (k) { return Object.keys(byDay[k].visitors).length; }), "#2463eb");
            drawChart("chart-pageviews", "bar", days, keys.map(function (k) { return byDay[k].views; }), "#13a879");
            drawChart("chart-clicks", "bar", days, keys.map(function (k) { return byDay[k].clicks; }), "#1749bd");
            drawChart("chart-categories", "doughnut", Object.keys(byCategory),
                Object.keys(byCategory).map(function (k) { return byCategory[k]; }),
                ["#2463eb", "#13a879", "#1749bd", "#647084", "#7c3aed", "#f59e0b"]);
        });
    }

    function fillList(id, counts) {
        var keys = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
        document.getElementById(id).innerHTML = keys.length
            ? keys.map(function (k) {
                return '<div class="stat-row"><span>' + k + "</span><strong>" + counts[k] + "</strong></div>";
            }).join("")
            : '<p class="empty-note">Sem dados no período.</p>';
    }

    function loadOrigin() {
        fetchEvents(function (rows) {
            var views = rows.filter(function (r) { return r.type === "pageview"; });
            var count = function (field) {
                var counts = {};
                views.forEach(function (r) {
                    var value = r[field] || "não informado";
                    counts[value] = (counts[value] || 0) + 1;
                });
                return counts;
            };
            fillList("origin-list", count("source"));
            fillList("device-list", count("device"));
            fillList("browser-list", count("browser"));
            fillList("os-list", count("os"));
            document.getElementById("origin-note").textContent = views.length
                ? "Origem e dispositivos do período selecionado no Dashboard."
                : "Ainda sem acessos registrados neste período.";
        });
    }

    document.querySelectorAll(".ranking-sort").forEach(function (button) {
        button.addEventListener("click", function () {
            document.querySelectorAll(".ranking-sort").forEach(function (item) { item.classList.remove("active"); });
            button.classList.add("active");
            rankingSort = button.getAttribute("data-sort");
            loadRankingAndCharts();
        });
    });

    document.querySelectorAll(".nav-item[data-section]").forEach(function (button) {
        button.addEventListener("click", function () {
            var section = button.getAttribute("data-section");
            if (section === "ranking") loadRankingAndCharts();
            if (section === "origem") loadOrigin();
        });
    });

    // Telas complementares: visitantes, visualizacoes, cliques, plataformas.
    function loadVisitors() {
        fetchEvents(function (rows) {
            var views = rows.filter(function (r) { return r.type === "pageview"; });
            var visitors = {};
            views.forEach(function (r) { if (r.visitor_id) visitors[r.visitor_id] = true; });
            var total = Object.keys(visitors).length;
            document.getElementById("visitors-total").textContent = total;
            document.getElementById("visitors-average").textContent =
                total ? (views.length / total).toFixed(1).replace(".", ",") : "0";
            var days = [], byDay = {};
            for (var d = currentDays - 1; d >= 0; d--) {
                var date = new Date(); date.setDate(date.getDate() - d);
                var key = date.toISOString().slice(0, 10);
                days.push(key.slice(8, 10) + "/" + key.slice(5, 7));
                byDay[key] = {};
            }
            views.forEach(function (r) {
                var key = (r.created_at || "").slice(0, 10);
                if (byDay[key] && r.visitor_id) byDay[key][r.visitor_id] = true;
            });
            drawChart("chart-visitors-page", "line", days,
                Object.keys(byDay).map(function (k) { return Object.keys(byDay[k]).length; }), "#2463eb");
            document.getElementById("visitors-note").textContent = views.length
                ? "Visitantes do período selecionado no Dashboard."
                : "Ainda sem acessos registrados neste período.";
        });
    }

    function loadViews() {
        fetchEvents(function (rows) {
            var counts = {};
            rows.filter(function (r) { return r.type === "pageview"; }).forEach(function (r) {
                counts[r.page] = (counts[r.page] || 0) + 1;
            });
            fillList("pages-list", counts);
            document.getElementById("views-note").textContent = Object.keys(counts).length
                ? "Páginas do período selecionado no Dashboard."
                : "Ainda sem acessos registrados neste período.";
        });
    }

    function loadClicks() {
        var since = new Date();
        if (currentDays === 1) { since.setHours(0, 0, 0, 0); }
        else { since.setDate(since.getDate() - (currentDays - 1)); since.setHours(0, 0, 0, 0); }
        supabase.from("events")
            .select("platform, page, source, device, created_at")
            .eq("type", "click")
            .gte("created_at", since.toISOString())
            .order("created_at", { ascending: false })
            .limit(100)
            .then(function (result) {
                var rows = result.error ? [] : (result.data || []);
                var info = platformInfo();
                document.getElementById("clicks-body").innerHTML = rows.map(function (r) {
                    var when = new Date(r.created_at).toLocaleString("pt-BR");
                    var name = r.platform && info[r.platform] ? info[r.platform].name : (r.platform || "—");
                    return "<tr><td>" + when + "</td><td>" + name + "</td><td>" + r.page +
                        "</td><td>" + (r.source || "—") + "</td><td>" + (r.device || "—") + "</td></tr>";
                }).join("");
                document.getElementById("clicks-note").textContent = rows.length
                    ? "Últimos cliques do período selecionado no Dashboard."
                    : "Ainda sem cliques registrados neste período.";
            });
    }

    function loadPlatforms() {
        fetchEvents(function (rows) {
            var stats = {};
            rows.forEach(function (r) {
                if (!r.platform) return;
                if (!stats[r.platform]) stats[r.platform] = { views: 0, clicks: 0 };
                if (r.type === "pageview") stats[r.platform].views++;
                if (r.type === "click") stats[r.platform].clicks++;
            });
            var list = (typeof platforms !== "undefined" ? platforms : []);
            document.getElementById("platforms-body").innerHTML = list.map(function (p) {
                var st = stats[p.id] || { views: 0, clicks: 0 };
                return "<tr><td>" + p.name + "</td><td>" + p.category + "</td><td>" + p.page +
                    "</td><td>" + (p.featured ? "Destaque" : "Ativa") + "</td><td>" + st.views +
                    "</td><td>" + st.clicks + "</td></tr>";
            }).join("");
        });
    }

    document.querySelectorAll(".nav-item[data-section]").forEach(function (button) {
        button.addEventListener("click", function () {
            var section = button.getAttribute("data-section");
            if (section === "visitantes") loadVisitors();
            if (section === "visualizacoes") loadViews();
            if (section === "cliques") loadClicks();
            if (section === "plataformas") loadPlatforms();
            if (section === "configuracoes") {
                supabase.auth.getSession().then(function (result) {
                    var session = result.data.session;
                    document.getElementById("settings-email").textContent =
                        session ? session.user.email : "—";
                });
            }
        });
    });
})();
