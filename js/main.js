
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
        indicacoes: "Indicações",
        cripto: "Criptomoedas"
    };

    // Ícones especiais
    const platformIcons = {
        zbd: "Z",
        "prime-opinion": "P"
    };

    // Verifica o arquivo platforms.js
    if (typeof platforms === "undefined" || !Array.isArray(platforms)) {
        console.error("Não foi possível carregar platforms.js.");
        return;
    }

    // Cria um cartão de plataforma
    function createPlatformCard(platform) {

        const card = document.createElement("article");
        card.className = "platform-card";
        card.dataset.category = platform.category || "";

        // Parte superior
        const top = document.createElement("div");
        top.className = "platform-top";

        const logo = document.createElement("div");
        logo.className = "platform-logo";

        if (platform.id === "zbd") {
            logo.classList.add("zbd-logo");
        }

        if (platform.id === "prime-opinion") {
            logo.classList.add("prime-logo");
        }

        logo.textContent =
            platformIcons[platform.id] ||
            platform.name.charAt(0).toUpperCase();

        const tag = document.createElement("span");
        tag.className = "platform-tag";
        tag.textContent =
            categoryNames[platform.category] ||
            platform.category ||
            "Plataforma";

        top.appendChild(logo);
        top.appendChild(tag);

        // Nome
        const name = document.createElement("h3");
        name.textContent = platform.name;

        // Descrição
        const description = document.createElement("p");
        description.textContent = platform.description;

        // Etiquetas
        const info = document.createElement("div");
        info.className = "platform-info";

        if (Array.isArray(platform.tags)) {
            platform.tags.forEach(function (item) {
                const span = document.createElement("span");
                span.textContent = item;
                info.appendChild(span);
            });
        }

        // Botão
        const button = document.createElement("a");
        button.className = "platform-button";
        button.textContent = "Conhecer plataforma";
        button.href = platform.page || "#";

        // Monta o cartão
        card.appendChild(top);
        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(info);
        card.appendChild(button);

        return card;
    }

    // Cria os quatro destaques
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

    // Cria todas as oportunidades
    function renderPlatforms() {

        platformGrid.innerHTML = "";

        platforms.forEach(function (platform) {
            platformGrid.appendChild(createPlatformCard(platform));
        });

    }

    // Pesquisa e filtros do catálogo completo
    function filterPlatforms() {

        const searchText = searchInput.value
            .toLowerCase()
            .trim();

        const selectedCategory = categoryFilter.value;

        const platformCards = Array.from(
            platformGrid.querySelectorAll(".platform-card")
        );

        let visibleCount = 0;

        platformCards.forEach(function (card) {

            const name =
                card.querySelector("h3")?.textContent.toLowerCase() || "";

            const description =
                card.querySelector("p")?.textContent.toLowerCase() || "";

            const categories =
                (card.dataset.category || "").toLowerCase();

            const tags =
                card.querySelector(".platform-info")?.textContent.toLowerCase() || "";

            const matchesSearch =
                name.includes(searchText) ||
                description.includes(searchText) ||
                tags.includes(searchText);

            const matchesCategory =
                selectedCategory === "todas" ||
                categories.split(/\s+/).includes(selectedCategory);

            const shouldShow = matchesSearch && matchesCategory;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }

        });

        if (emptyResults) {
            emptyResults.hidden = visibleCount !== 0;
        }

    }

    // Inicialização
    renderFeatured();
    renderPlatforms();
    filterPlatforms();

    // Eventos
    searchInput.addEventListener("input", filterPlatforms);
    categoryFilter.addEventListener("change", filterPlatforms);

});
