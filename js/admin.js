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
})();
