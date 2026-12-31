document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("productCategory");
    const productsGrid = document.getElementById("productsGrid");
    const productsEmpty = document.getElementById("productsEmpty");

    if (!searchInput || !categoryFilter || !productsGrid) {
        return;
    }

    if (typeof products === "undefined" || !Array.isArray(products)) {
        console.error("Não foi possível carregar products.js.");
        return;
    }

    let selectedStore = "mercado-livre";
    const storeButtons = document.querySelectorAll(".store-button");

    const categoryNames = {
        "mais-vendidos": "Mais vendidos",
        tecnologia: "Tecnologia",
        casa: "Casa",
        moda: "Moda",
        beleza: "Beleza",
        games: "Games e acessórios"
    };

    function createProductCard(product) {

        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.className = "product-image";
        image.src = product.image || "";
        image.alt = product.name || "Produto";
        image.loading = "lazy";

        image.addEventListener("error", function () {
            image.style.display = "none";
        });

        const content = document.createElement("div");
        content.className = "product-content";

        const category = document.createElement("span");
        category.className = "product-category";
        category.textContent =
            categoryNames[product.category] || "Produto";

        const name = document.createElement("h3");
        name.textContent = product.name || "Produto";

        const description = document.createElement("p");
        description.className = "product-description";
        description.textContent = product.description || "";

        content.appendChild(category);
        content.appendChild(name);
        content.appendChild(description);

        if (product.price) {
            const price = document.createElement("p");
            price.className = "product-price";
            price.textContent = product.price;
            content.appendChild(price);
        }

        const button = document.createElement("a");
        button.className = "product-button";
        button.textContent = "Ver oferta";
        button.href = product.link || "#";

        if (product.link && /^https?:\/\//i.test(product.link)) {
            button.target = "_blank";
            button.rel = "noopener noreferrer sponsored";
        }

        content.appendChild(button);

        if (product.image) {
            card.appendChild(image);
        }

        card.appendChild(content);

        return card;
    }

    function filterProducts() {

        const searchText = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;

        productsGrid.innerHTML = "";

        let visibleCount = 0;

        products.forEach(function (product) {

            const name = (product.name || "").toLowerCase();
            const description = (product.description || "").toLowerCase();

            const matchesSearch =
                !searchText ||
                name.includes(searchText) ||
                description.includes(searchText);

            const matchesCategory =
                selectedCategory === "todas" ||
                product.category === selectedCategory;

            const matchesStore =
                (product.store || "mercado-livre") === selectedStore;

            if (matchesSearch && matchesCategory && matchesStore) {

                productsGrid.appendChild(createProductCard(product));

                visibleCount++;
            }

        });

        if (productsEmpty) {
            productsEmpty.hidden = visibleCount !== 0;
        }
    }

    storeButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectedStore = button.dataset.store;
            storeButtons.forEach(function (b) {
                b.classList.toggle("active", b === button);
            });
            filterProducts();
        });
    });

    searchInput.addEventListener("input", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);

    filterProducts();

});
