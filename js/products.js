const products = [

    /*
    MODELO PARA CADASTRAR NOVOS PRODUTOS:

    {
        id: "nome-do-produto",
        name: "Nome do produto",
        category: "tecnologia",
        description: "Descrição do produto.",
        price: "R$ 99,90",
        image: "URL_DA_IMAGEM",
        link: "LINK_DE_AFILIADO",
        featured: false
    },

    CATEGORIAS:
    mais-vendidos
    tecnologia
    casa
    moda
    beleza
    games
    */

    {
        id: "tenis-kappa-pulse-rx",
        name: "Tênis Kappa Pulse Rx Unissex Corrida Conforto",
        category: "mais-vendidos",
        description: "Nota 4.7 e mais de 100 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 119,99",
        image: "https://http2.mlstatic.com/D_Q_NP_2X_736580-MLB110896736891_042026-E-tnis-kappa-pulse-rx-unissex-corrida-conforto.webp",
        link: "https://meli.la/1HuDnVK",
        featured: true
    },
    {
        id: "kit-10-potes-1-litro",
        name: "Kit 10 Potes 1 Litro Transparente Marmita Fitness Bpa Free Tampa Hermética",
        category: "mais-vendidos",
        description: "Nota 4.8 e mais de 100 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 29,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_845579-MLA99599583170_122025-O.webp",
        link: "https://meli.la/16sgwbk",
        featured: true
    },
    {
        id: "razer-gold-digital-10",
        name: "Razer Gold Digital R$ 10 (Digital)",
        category: "mais-vendidos",
        description: "Nota 4.1 e mais de 100 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 10,00",
        image: "https://http2.mlstatic.com/D_NQ_NP_622985-MLA86808807244_072025-O.webp",
        link: "https://meli.la/1Uu3p4d",
        featured: true
    },
    {
        id: "kit-6-pares-meias-lupo",
        name: "Kit 6 Pares Meias Lupo Cano Médio Esportivas Academia",
        category: "mais-vendidos",
        description: "Nota 4.8 e mais de 250 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 58,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_906724-MLB75371075175_032024-O-kit-6-pares-meias-lupo-cano-medio-esportivas-academy.webp",
        link: "https://meli.la/2a8furV",
        featured: true
    },
    {
        id: "pincel-maquiagem-kit-13",
        name: "Pincel Maquiagem Kit 13 Peças Profissional Estojo Esponjas Roxo",
        category: "mais-vendidos",
        description: "Nota 4.5 e mais de 100 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 35,80",
        image: "https://http2.mlstatic.com/D_NQ_NP_756953-MLA79432505733_092024-O.webp",
        link: "https://meli.la/14xqhMz",
        featured: true
    },
    {
        id: "cesto-roupa-bambu-50l",
        name: "Cesto De Roupa Suja De Bambu Com Tampa E Alças 50 Litros",
        category: "mais-vendidos",
        description: "Nota 4.8 e mais de 100 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 59,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_644722-MLB72055434387_102023-O.webp",
        link: "https://meli.la/1XGAuQa",
        featured: true
    },
    {
        id: "kit-5-estantes-modulares",
        name: "Kit de 5 Estantes Modulares de Plástico Libery Casa com 5 Prateleiras Preto",
        category: "mais-vendidos",
        description: "Nota 4.6 e mais de 10 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 56,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_901278-MLA92958499646_092025-O.webp",
        link: "https://meli.la/1xZcgAi",
        featured: true
    },
    {
        id: "kit-10-cuecas-boxer-lupo",
        name: "Kit 10 Cuecas Boxer Lupo Algodão Confortável Box Original",
        category: "mais-vendidos",
        description: "Nota 4.8 e mais de 100 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 179,99",
        image: "https://http2.mlstatic.com/D_NQ_NP_862316-MLB84465466786_052025-O-kit-10-cuecas-boxer-lupo-algodo-confortavel-box-original.webp",
        link: "https://meli.la/1i8465G",
        featured: true
    },
    {
        id: "cabo-usb-c-turbo-60w",
        name: "Cabo Carregador Usb-c Tipo C Turbo 60w 1m Nylon Trançado Reforçado",
        category: "mais-vendidos",
        description: "Nota 4.9 e mais de 50 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 19,90",
        image: "https://http2.mlstatic.com/D_NQ_NP_689291-MLA114706968929_072026-O.webp",
        link: "https://meli.la/18CfLei",
        featured: true
    },
    {
        id: "tapete-peludo-200x150",
        name: "Tapete 2,00x1,50 Peludo Felpudo Sala E Quarto Marrom Mesclado",
        category: "mais-vendidos",
        description: "Nota 4.6 e mais de 250 mil vendidos. Preço conferido em 30/12/2026, pode mudar.",
        price: "R$ 64,16",
        image: "https://http2.mlstatic.com/D_NQ_NP_807514-MLA100005492675_122025-O.webp",
        link: "https://meli.la/1NcPv4V",
        featured: true
    }

];
