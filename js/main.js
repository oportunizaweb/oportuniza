
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const platformGrid = document.getElementById("platformGrid");
    const featuredGrid = document.getElementById("featuredGrid");
    const emptyResults = document.getElementById("emptyResults");

    if (
        !searchInput ||
        !categoryFilter ||
        !platformGrid ||
        !featuredGrid
    ) {
        return;
    }

    // Categorias
    const categoryNames = {
        jogos: "Jogos e aplicativos",
        pesquisas: "Pesquisas online",
        carteiras: "Carteiras digitais",
        trabalho: "Trabalho online",
        cashback: "Cashback",
        indicacoes: "Indicações",
        cripto: "Criptomoedas"
    };

    // Ícones especiais
    const platformIcons = {
        zbd: "Z",
        "prime-opinion": "P"
    };

    // Verifica platforms.js
    if (typeof platforms === "undefined" || !Array.isArray(platforms)) {
        console.error("Não foi possível carregar platforms.js.");
        return;
    }

    // Cria cartão
    function createPlatformCard(platform) {

        const card = document.createElement("article");
        card.className = "platform-card";
        card.dataset.category = platform.category || "";

        const top = document.createElement("div");
        top.className = "platform-top";

        const logo = document.createElement("div");
        logo.className = "platform-logo";

        if (platform.id === "zbd") {
            logo.classList.add("zbd-logo");
        }

        if (["prime-opinion","faucetpay","attapoll","freecash","timebucks","sproutgigs","freelancer","meliuz","clickworker","meseems"].includes(platform.id)) {
            logo.classList.add("prime-logo");
        }

        if (platform.image) {
            const img = document.createElement("img");
            img.src = platform.image;
            img.alt = platform.name;
            img.className = "platform-logo-img" + (platform.id === "meseems" ? " logo-orange" : (["prime-opinion","faucetpay","attapoll","freecash","timebucks","sproutgigs","freelancer","meliuz"].includes(platform.id) ? " logo-contain" : ""));
            logo.appendChild(img);
        } else {
            logo.textContent =
                platformIcons[platform.id] ||
                platform.name.charAt(0).toUpperCase();
        }

        const tag = document.createElement("span");
        tag.className = "platform-tag";
        tag.textContent =
            categoryNames[platform.category] ||
            platform.category ||
            "Plataforma";

        top.appendChild(logo);
        top.appendChild(tag);

        const name = document.createElement("h3");
        name.textContent = platform.name;

        const description = document.createElement("p");
        description.textContent = platform.description;

        const info = document.createElement("div");
        info.className = "platform-info";

        if (Array.isArray(platform.tags)) {
            platform.tags.forEach(function (item) {
                const span = document.createElement("span");
                span.textContent = item;
                info.appendChild(span);
            });
        }

        const button = document.createElement("a");
        button.className = "platform-button";
        button.textContent = "Conhecer plataforma";
        button.href = platform.page || "#";

        card.appendChild(top);
        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(info);
        card.appendChild(button);

        return card;
    }

    // Exibe somente os quatro destaques
    function renderFeatured() {

        featuredGrid.innerHTML = "";

        const featuredPlatforms = platforms
            .filter(function (platform) {
                return platform.featured === true;
            })
            .slice(0, 4);

        featuredPlatforms.forEach(function (platform) {
            featuredGrid.appendChild(createPlatformCard(platform));
        });

    }

    // Pesquisa e filtros
    function filterPlatforms() {

        const searchText = searchInput.value
            .toLowerCase()
            .trim();

        const selectedCategory = categoryFilter.value;

        const hasSearch = searchText.length > 0;
        const hasCategory = selectedCategory !== "todas";

        // Limpa resultados anteriores
        platformGrid.innerHTML = "";

        // Sem pesquisa ou categoria, não mostra cartões
        if (!hasSearch && !hasCategory) {
            if (emptyResults) {
                emptyResults.hidden = true;
            }
            return;
        }

        let visibleCount = 0;

        platforms.forEach(function (platform) {

            const name = (platform.name || "").toLowerCase();

            const description =
                (platform.description || "").toLowerCase();

            const tags = Array.isArray(platform.tags)
                ? platform.tags.join(" ").toLowerCase()
                : "";

            const matchesSearch =
                !hasSearch ||
                name.includes(searchText) ||
                description.includes(searchText) ||
                tags.includes(searchText);

            const matchesCategory =
                !hasCategory ||
                platform.category === selectedCategory;

            if (matchesSearch && matchesCategory) {

                platformGrid.appendChild(
                    createPlatformCard(platform)
                );

                visibleCount++;

            }

        });

        // Mensagem quando não encontrar resultados
        if (emptyResults) {
            emptyResults.hidden = visibleCount !== 0;
        }

    }

    // Inicialização
    renderFeatured();

    // Catálogo começa vazio
    platformGrid.innerHTML = "";

    // Eventos
    searchInput.addEventListener("input", filterPlatforms);
    categoryFilter.addEventListener("change", filterPlatforms);

});
