
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const platformGrid = document.getElementById("platformGrid");
    const emptyResults = document.getElementById("emptyResults");

    // Verifica se os elementos existem
    if (!searchInput || !categoryFilter || !platformGrid) {
        return;
    }

    const platformCards = Array.from(
        platformGrid.querySelectorAll(".platform-card")
    );

    // Função para pesquisar e filtrar
    function filterPlatforms() {

        const searchText = searchInput.value
            .toLowerCase()
            .trim();

        const selectedCategory = categoryFilter.value;

        let visibleCount = 0;

        platformCards.forEach(function (card) {

            const name = card.querySelector("h3")?.textContent.toLowerCase() || "";
            const description = card.querySelector("p")?.textContent.toLowerCase() || "";
            const categories = (card.dataset.category || "").toLowerCase();

            const matchesSearch =
                name.includes(searchText) ||
                description.includes(searchText);

            const matchesCategory =
                selectedCategory === "todas" ||
                categories.split(/\s+/).includes(selectedCategory);

            const shouldShow = matchesSearch && matchesCategory;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }

        });

        // Mostra mensagem quando não existem resultados
        if (emptyResults) {
            emptyResults.hidden = visibleCount !== 0;
        }

    }

    // Eventos de pesquisa
    searchInput.addEventListener("input", filterPlatforms);

    // Evento de filtro
    categoryFilter.addEventListener("change", filterPlatforms);

    // Executa uma vez ao carregar
    filterPlatforms();

});
